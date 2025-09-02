# API Contracts - Lokrogamer Homepage

## Backend Implementation Plan

### Current Mock Data to Backend Migration

The frontend currently uses mock data from `/app/frontend/src/data/mock.js`. We need to create backend APIs to replace this mock data and enable dynamic content management.

## API Endpoints to Implement

### 1. Profile API
**Endpoint:** `GET /api/profile`
**Purpose:** Get Lokrogamer's profile information
**Response:**
```json
{
  "name": "Lokrogamer",
  "title": "Streamer & Developer",
  "bio": "Building the future of gaming and development...",
  "logo": "https://lokrogaming.github.io/src/assets/icon.ico",
  "social": {
    "tiktok": { "username": "@lokrogaming", "url": "https://tiktok.com/@lokrogaming" },
    "discord": { "invite": "dcs.lol/lokrogaming", "url": "https://dcs.lol/lokrogaming" },
    "whatsapp": { "url": "https://lokrogaming.github.io/redirect?targeteduser=lokrogamer&target=whatsapp" }
  }
}
```

### 2. Projects API
**Endpoint:** `GET /api/projects`
**Purpose:** Get all projects (startups + personal projects)
**Response:**
```json
[
  {
    "id": "1",
    "name": "Portfoleez",
    "type": "startup",
    "description": "Revolutionary portfolio platform for creators and professionals",
    "status": "active",
    "category": "SaaS Platform",
    "tech": ["React", "Node.js", "MongoDB"],
    "url": "#",
    "image": "https://images.unsplash.com/...",
    "created_at": "2024-01-01T00:00:00Z"
  }
]
```

### 3. Partners API
**Endpoint:** `GET /api/partners`
**Purpose:** Get all gaming partners/friends
**Response:**
```json
[
  {
    "id": "1",
    "name": "Reu",
    "role": "Gaming Partner",
    "avatar": "https://images.unsplash.com/...",
    "status": "online",
    "games": ["Forza Horizon 5", "Minecraft", "The Crew 2"],
    "last_seen": "2024-01-01T00:00:00Z"
  }
]
```

### 4. Games API
**Endpoint:** `GET /api/games`
**Purpose:** Get all games with stats
**Query Parameters:** 
- `genre` (optional): Filter by genre
- `status` (optional): Filter by status
**Response:**
```json
[
  {
    "id": "1",
    "name": "Forza Horizon 5",
    "genre": "Racing",
    "platform": "PC",
    "status": "currently playing",
    "hours": 350,
    "rank": null,
    "image": "https://images.unsplash.com/...",
    "last_played": "2024-01-01T00:00:00Z"
  }
]
```

### 5. Search API
**Endpoint:** `GET /api/search`
**Purpose:** Search across games and startups
**Query Parameters:**
- `q` (required): Search query
- `category` (optional): Filter by category (games, startups)
**Response:**
```json
{
  "results": [
    {
      "id": "game-forza-horizon-5",
      "name": "Forza Horizon 5",
      "type": "game",
      "category": "Games",
      "description": null
    },
    {
      "id": "startup-portfoleez",
      "name": "Portfoleez",
      "type": "startup",
      "category": "Startups",
      "description": "Revolutionary portfolio platform"
    }
  ],
  "total": 2
}
```

### 6. Contact API
**Endpoint:** `POST /api/contact`
**Purpose:** Handle contact form submissions
**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "subject": "Collaboration Inquiry",
  "message": "I'd like to collaborate on..."
}
```
**Response:**
```json
{
  "success": true,
  "message": "Message sent successfully",
  "id": "contact_123"
}
```

## MongoDB Collections

### 1. Profile Collection
```javascript
{
  _id: ObjectId,
  name: String,
  title: String,
  bio: String,
  logo: String,
  social: {
    tiktok: { username: String, url: String },
    discord: { invite: String, url: String },
    whatsapp: { url: String }
  },
  updated_at: Date
}
```

### 2. Projects Collection
```javascript
{
  _id: ObjectId,
  name: String,
  type: String, // 'startup' | 'project'
  description: String,
  status: String, // 'active' | 'live' | 'completed'
  category: String,
  tech: [String],
  url: String,
  image: String,
  created_at: Date,
  updated_at: Date
}
```

### 3. Partners Collection
```javascript
{
  _id: ObjectId,
  name: String,
  role: String,
  avatar: String,
  status: String, // 'online' | 'offline' | 'away'
  games: [String],
  last_seen: Date,
  created_at: Date,
  updated_at: Date
}
```

### 4. Games Collection
```javascript
{
  _id: ObjectId,
  name: String,
  genre: String,
  platform: String,
  status: String, // 'currently playing' | 'streaming' | 'casual' | etc.
  hours: Number,
  rank: String,
  image: String,
  last_played: Date,
  created_at: Date,
  updated_at: Date
}
```

### 5. Contacts Collection
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  subject: String,
  message: String,
  status: String, // 'new' | 'read' | 'replied'
  created_at: Date
}
```

## Frontend Integration Changes

### Files to Update:
1. **Remove mock dependency**: Update App.js to remove mock data imports
2. **Create API service**: Create `/app/frontend/src/services/api.js` for API calls
3. **Update components**: Replace mock data with API calls in:
   - Hero.jsx (for profile data)
   - Projects.jsx (for projects data)
   - Partners.jsx (for partners data)
   - Games.jsx (for games data)
   - SearchResults.jsx (for search API)
   - Contact.jsx (for contact form submission)

### API Service Structure:
```javascript
// /app/frontend/src/services/api.js
const API_BASE = process.env.REACT_APP_BACKEND_URL + '/api';

export const apiService = {
  getProfile: () => fetch(`${API_BASE}/profile`).then(res => res.json()),
  getProjects: () => fetch(`${API_BASE}/projects`).then(res => res.json()),
  getPartners: () => fetch(`${API_BASE}/partners`).then(res => res.json()),
  getGames: (filters) => fetch(`${API_BASE}/games?${new URLSearchParams(filters)}`).then(res => res.json()),
  search: (query) => fetch(`${API_BASE}/search?q=${encodeURIComponent(query)}`).then(res => res.json()),
  submitContact: (data) => fetch(`${API_BASE}/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  }).then(res => res.json())
};
```

## Implementation Priority:
1. ✅ Setup MongoDB models and seed data
2. ✅ Implement GET APIs (profile, projects, partners, games, search)
3. ✅ Implement POST API (contact form)
4. ✅ Update frontend to use APIs instead of mock data
5. ✅ Test all endpoints and functionality
6. ✅ Error handling and loading states

## Error Handling:
- All APIs should return consistent error responses
- Frontend should handle loading states and errors gracefully
- Contact form should show success/error messages using toast notifications