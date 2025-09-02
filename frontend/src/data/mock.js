// Mock data for Lokrogamer's homepage
export const mockData = {
  // Personal info
  profile: {
    name: "Lokrogamer",
    title: "Streamer & Developer",
    bio: "Building the future of gaming and development. Creator of innovative startups and passionate gamer.",
    logo: "https://lokrogaming.github.io/src/assets/icon.ico",
    social: {
      tiktok: {
        username: "@lokrogaming",
        url: "https://tiktok.com/@lokrogaming"
      },
      discord: {
        invite: "dcs.lol/lokrogaming",
        url: "https://dcs.lol/lokrogaming"
      },
      whatsapp: {
        url: "https://lokrogaming.github.io/redirect?targeteduser=lokrogamer&target=whatsapp"
      }
    }
  },

  // Partners (closest friends)
  partners: [
    {
      id: 1,
      name: "Reu",
      role: "Gaming Partner",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      status: "online",
      games: ["Forza Horizon 5", "Minecraft", "The Crew 2"]
    },
    {
      id: 2,
      name: "Igris",
      role: "Development Partner",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      status: "offline",
      games: ["Minecraft", "Roblox", "Cities: Skylines"]
    },
    {
      id: 3,
      name: "Solar",
      role: "Content Partner",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
      status: "online",
      games: ["Fortnite", "Roblox", "Minecraft"]
    },
    {
      id: 4,
      name: "Eministar",
      role: "Creative Partner",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      status: "away",
      games: ["Cities: Skylines", "Forza Horizon 5", "The Crew 2"]
    }
  ],

  // Projects and Startups
  projects: [
    {
      id: 1,
      name: "Portfoleez",
      type: "startup",
      description: "Revolutionary portfolio platform for creators and professionals",
      status: "active",
      category: "SaaS Platform",
      tech: ["React", "Node.js", "MongoDB"],
      url: "#",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      name: "Nodea",
      type: "startup",
      description: "Next-generation development tools for modern applications",
      status: "active",
      category: "Developer Tools",
      tech: ["TypeScript", "Docker", "Kubernetes"],
      url: "#",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      name: "Lokrogaming Website",
      type: "project",
      description: "Personal brand website and streaming hub",
      status: "live",
      category: "Personal Brand",
      tech: ["React", "Tailwind", "FastAPI"],
      url: "#",
      image: "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&h=250&fit=crop"
    }
  ],

  // Games featured/played
  games: [
    {
      id: 1,
      name: "Forza Horizon 5",
      genre: "Racing",
      platform: "PC",
      status: "currently playing",
      hours: 350,
      rank: null,
      image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop"
    },
    {
      id: 2,
      name: "Minecraft",
      genre: "Sandbox",
      platform: "PC",
      status: "streaming",
      hours: 800,
      rank: null,
      image: "https://images.unsplash.com/photo-1606710834625-b991b4088c94?w=300&h=200&fit=crop"
    },
    {
      id: 3,
      name: "Fortnite",
      genre: "Battle Royale",
      platform: "PC",
      status: "casual",
      hours: 120,
      rank: null,
      image: "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=300&h=200&fit=crop"
    },
    {
      id: 4,
      name: "Roblox",
      genre: "Platform",
      platform: "PC",
      status: "regularly playing",
      hours: 200,
      rank: null,
      image: "https://images.unsplash.com/photo-1612404822203-3ddeb1abe6cd?w=300&h=200&fit=crop"
    },
    {
      id: 5,
      name: "Cities: Skylines",
      genre: "Simulation",
      platform: "PC",
      status: "building",
      hours: 450,
      rank: null,
      image: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&h=200&fit=crop"
    },
    {
      id: 6,
      name: "The Crew 2",
      genre: "Racing",
      platform: "PC",
      status: "casual",
      hours: 180,
      rank: null,
      image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=300&h=200&fit=crop"
    }
  ],

  // Search functionality data
  searchableItems: [
    // Games
    ...Array.from(new Set([
      "Valorant", "League of Legends", "Minecraft", "CS2", "Apex Legends", 
      "Rocket League", "Rust", "Fortnite", "Among Us", "FIFA", "Fall Guys"
    ])).map(game => ({
      id: `game-${game.toLowerCase().replace(/\s+/g, '-')}`,
      name: game,
      type: "game",
      category: "Games"
    })),
    // Startups
    {
      id: "startup-portfoleez",
      name: "Portfoleez",
      type: "startup",
      category: "Startups",
      description: "Revolutionary portfolio platform"
    },
    {
      id: "startup-nodea",
      name: "Nodea", 
      type: "startup",
      category: "Startups",
      description: "Next-generation development tools"
    }
  ]
};

// Helper functions for search
export const searchItems = (query) => {
  if (!query.trim()) return [];
  
  const lowercaseQuery = query.toLowerCase();
  return mockData.searchableItems.filter(item =>
    item.name.toLowerCase().includes(lowercaseQuery) ||
    (item.description && item.description.toLowerCase().includes(lowercaseQuery))
  );
};

export const getItemsByCategory = (category) => {
  return mockData.searchableItems.filter(item => item.category === category);
};