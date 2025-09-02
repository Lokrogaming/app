from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any
from datetime import datetime
import uuid

# Profile Models
class SocialLinks(BaseModel):
    tiktok: Dict[str, str] = Field(default={"username": "@lokrogaming", "url": "https://tiktok.com/@lokrogaming"})
    discord: Dict[str, str] = Field(default={"invite": "dcs.lol/lokrogaming", "url": "https://dcs.lol/lokrogaming"})
    whatsapp: Dict[str, str] = Field(default={"url": "https://lokrogaming.github.io/redirect?targeteduser=lokrogamer&target=whatsapp"})

class Profile(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = "Lokrogamer"
    title: str = "Streamer & Developer"
    bio: str = "Building the future of gaming and development. Creator of innovative startups and passionate gamer."
    logo: str = "https://lokrogaming.github.io/src/assets/icon.ico"
    social: SocialLinks = Field(default_factory=SocialLinks)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

# Project Models
class Project(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    type: str  # 'startup' | 'project'
    description: str
    status: str  # 'active' | 'live' | 'completed'
    category: str
    tech: List[str]
    url: str = "#"
    image: str
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class ProjectCreate(BaseModel):
    name: str
    type: str
    description: str
    status: str
    category: str
    tech: List[str]
    url: str = "#"
    image: str

# Partner Models
class Partner(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    role: str
    avatar: str
    status: str  # 'online' | 'offline' | 'away'
    games: List[str]
    last_seen: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class PartnerCreate(BaseModel):
    name: str
    role: str
    avatar: str
    status: str
    games: List[str]

# Game Models
class Game(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    genre: str
    platform: str = "PC"
    status: str  # 'currently playing' | 'streaming' | 'casual' | 'regularly playing' | 'building'
    hours: int
    rank: Optional[str] = None
    image: str
    last_played: datetime = Field(default_factory=datetime.utcnow)
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)

class GameCreate(BaseModel):
    name: str
    genre: str
    platform: str = "PC"
    status: str
    hours: int
    rank: Optional[str] = None
    image: str

# Contact Models
class Contact(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    subject: str
    message: str
    status: str = "new"  # 'new' | 'read' | 'replied'
    created_at: datetime = Field(default_factory=datetime.utcnow)

class ContactCreate(BaseModel):
    name: str
    email: str
    subject: str
    message: str

# Search Models
class SearchResult(BaseModel):
    id: str
    name: str
    type: str  # 'game' | 'startup'
    category: str  # 'Games' | 'Startups'
    description: Optional[str] = None

class SearchResponse(BaseModel):
    results: List[SearchResult]
    total: int

# Response Models
class APIResponse(BaseModel):
    success: bool
    message: str
    data: Optional[Any] = None

class ContactResponse(BaseModel):
    success: bool
    message: str
    id: str