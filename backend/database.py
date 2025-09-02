from motor.motor_asyncio import AsyncIOMotorClient
import os
from typing import List, Optional
import logging
from dotenv import load_dotenv
from pathlib import Path

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

logger = logging.getLogger(__name__)

# MongoDB connection
mongo_url = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
db_name = os.environ.get('DB_NAME', 'test_database')
client = AsyncIOMotorClient(mongo_url)
db = client[db_name]

# Collections
profile_collection = db.profile
projects_collection = db.projects
partners_collection = db.partners
games_collection = db.games
contacts_collection = db.contacts

class DatabaseManager:
    @staticmethod
    async def seed_data():
        """Seed initial data into the database"""
        try:
            # Check if data already exists
            existing_profile = await profile_collection.find_one()
            if existing_profile:
                logger.info("Database already seeded, skipping...")
                return

            # Seed Profile
            profile_data = {
                "id": "profile_1",
                "name": "Lokrogamer",
                "title": "Streamer & Developer",
                "bio": "Building the future of gaming and development. Creator of innovative startups and passionate gamer.",
                "logo": "https://lokrogaming.github.io/src/assets/icon.ico",
                "social": {
                    "tiktok": {"username": "@lokrogaming", "url": "https://tiktok.com/@lokrogaming"},
                    "discord": {"invite": "dcs.lol/lokrogaming", "url": "https://dcs.lol/lokrogaming"},
                    "whatsapp": {"url": "https://lokrogaming.github.io/redirect?targeteduser=lokrogamer&target=whatsapp"}
                }
            }
            await profile_collection.insert_one(profile_data)

            # Seed Projects
            projects_data = [
                {
                    "id": "1",
                    "name": "Portfoleez",
                    "type": "startup",
                    "description": "Revolutionary portfolio platform for creators and professionals",
                    "status": "active",
                    "category": "SaaS Platform",
                    "tech": ["React", "Node.js", "MongoDB"],
                    "url": "#",
                    "image": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
                },
                {
                    "id": "2",
                    "name": "Nodea",
                    "type": "startup",
                    "description": "Next-generation development tools for modern applications",
                    "status": "active",
                    "category": "Developer Tools",
                    "tech": ["TypeScript", "Docker", "Kubernetes"],
                    "url": "#",
                    "image": "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&h=250&fit=crop"
                },
                {
                    "id": "3",
                    "name": "Lokrogaming Website",
                    "type": "project",
                    "description": "Personal brand website and streaming hub",
                    "status": "live",
                    "category": "Personal Brand",
                    "tech": ["React", "Tailwind", "FastAPI"],
                    "url": "#",
                    "image": "https://images.unsplash.com/photo-1547394765-185e1e68f34e?w=400&h=250&fit=crop"
                }
            ]
            await projects_collection.insert_many(projects_data)

            # Seed Partners
            partners_data = [
                {
                    "id": "1",
                    "name": "Reu",
                    "role": "Gaming Partner",
                    "avatar": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
                    "status": "online",
                    "games": ["Forza Horizon 5", "Minecraft", "The Crew 2"]
                },
                {
                    "id": "2",
                    "name": "Igris",
                    "role": "Development Partner",
                    "avatar": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
                    "status": "offline",
                    "games": ["Minecraft", "Roblox", "Cities: Skylines"]
                },
                {
                    "id": "3",
                    "name": "Solar",
                    "role": "Content Partner",
                    "avatar": "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face",
                    "status": "online",
                    "games": ["Fortnite", "Roblox", "Minecraft"]
                },
                {
                    "id": "4",
                    "name": "Eministar",
                    "role": "Creative Partner",
                    "avatar": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
                    "status": "away",
                    "games": ["Cities: Skylines", "Forza Horizon 5", "The Crew 2"]
                }
            ]
            await partners_collection.insert_many(partners_data)

            # Seed Games
            games_data = [
                {
                    "id": "1",
                    "name": "Forza Horizon 5",
                    "genre": "Racing",
                    "platform": "PC",
                    "status": "currently playing",
                    "hours": 350,
                    "rank": None,
                    "image": "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop"
                },
                {
                    "id": "2",
                    "name": "Minecraft",
                    "genre": "Sandbox",
                    "platform": "PC",
                    "status": "streaming",
                    "hours": 800,
                    "rank": None,
                    "image": "https://images.unsplash.com/photo-1606710834625-b991b4088c94?w=300&h=200&fit=crop"
                },
                {
                    "id": "3",
                    "name": "Fortnite",
                    "genre": "Battle Royale",
                    "platform": "PC",
                    "status": "casual",
                    "hours": 120,
                    "rank": None,
                    "image": "https://images.unsplash.com/photo-1551103782-8ab07afd45c1?w=300&h=200&fit=crop"
                },
                {
                    "id": "4",
                    "name": "Roblox",
                    "genre": "Platform",
                    "platform": "PC",
                    "status": "regularly playing",
                    "hours": 200,
                    "rank": None,
                    "image": "https://images.unsplash.com/photo-1612404822203-3ddeb1abe6cd?w=300&h=200&fit=crop"
                },
                {
                    "id": "5",
                    "name": "Cities: Skylines",
                    "genre": "Simulation",
                    "platform": "PC",
                    "status": "building",
                    "hours": 450,
                    "rank": None,
                    "image": "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=300&h=200&fit=crop"
                },
                {
                    "id": "6",
                    "name": "The Crew 2",
                    "genre": "Racing",
                    "platform": "PC",
                    "status": "casual",
                    "hours": 180,
                    "rank": None,
                    "image": "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=300&h=200&fit=crop"
                }
            ]
            await games_collection.insert_many(games_data)

            logger.info("Database seeded successfully!")

        except Exception as e:
            logger.error(f"Error seeding database: {e}")
            raise

    @staticmethod
    async def get_profile() -> Optional[dict]:
        """Get profile data"""
        return await profile_collection.find_one({}, {"_id": 0})

    @staticmethod
    async def get_projects() -> List[dict]:
        """Get all projects"""
        cursor = projects_collection.find({}, {"_id": 0})
        return await cursor.to_list(1000)

    @staticmethod
    async def get_partners() -> List[dict]:
        """Get all partners"""
        cursor = partners_collection.find({}, {"_id": 0})
        return await cursor.to_list(1000)

    @staticmethod
    async def get_games(genre: Optional[str] = None, status: Optional[str] = None) -> List[dict]:
        """Get games with optional filtering"""
        filter_query = {}
        if genre and genre != "all":
            filter_query["genre"] = genre
        if status and status != "all":
            filter_query["status"] = status
        
        cursor = games_collection.find(filter_query, {"_id": 0})
        return await cursor.to_list(1000)

    @staticmethod
    async def search_items(query: str) -> List[dict]:
        """Search across games and startups"""
        results = []
        
        # Search games
        games_cursor = games_collection.find(
            {"name": {"$regex": query, "$options": "i"}},
            {"_id": 0}
        )
        games = await games_cursor.to_list(1000)
        
        for game in games:
            results.append({
                "id": f"game-{game['name'].lower().replace(' ', '-').replace(':', '')}",
                "name": game["name"],
                "type": "game",
                "category": "Games",
                "description": None
            })

        # Search projects/startups
        projects_cursor = projects_collection.find(
            {"$or": [
                {"name": {"$regex": query, "$options": "i"}},
                {"description": {"$regex": query, "$options": "i"}}
            ]},
            {"_id": 0}
        )
        projects = await projects_cursor.to_list(1000)
        
        for project in projects:
            results.append({
                "id": f"startup-{project['name'].lower().replace(' ', '-')}",
                "name": project["name"],
                "type": "startup",
                "category": "Startups",
                "description": project["description"]
            })

        return results

    @staticmethod
    async def create_contact(contact_data: dict) -> str:
        """Create a new contact entry"""
        result = await contacts_collection.insert_one(contact_data)
        return str(result.inserted_id)