from fastapi import APIRouter, HTTPException, Query
from typing import Optional, List
import logging
from .database import DatabaseManager
from .models import (
    Profile, Project, Partner, Game, Contact, 
    ContactCreate, ContactResponse, SearchResponse, SearchResult,
    APIResponse
)

logger = logging.getLogger(__name__)

# Create router with /api prefix
router = APIRouter(prefix="/api")

@router.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Lokrogamer API is running!", "status": "healthy"}

@router.get("/profile")
async def get_profile():
    """Get profile information"""
    try:
        profile = await DatabaseManager.get_profile()
        if not profile:
            raise HTTPException(status_code=404, detail="Profile not found")
        return profile
    except Exception as e:
        logger.error(f"Error getting profile: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/projects")
async def get_projects():
    """Get all projects"""
    try:
        projects = await DatabaseManager.get_projects()
        return projects
    except Exception as e:
        logger.error(f"Error getting projects: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/partners")
async def get_partners():
    """Get all partners"""
    try:
        partners = await DatabaseManager.get_partners()
        return partners
    except Exception as e:
        logger.error(f"Error getting partners: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/games")
async def get_games(
    genre: Optional[str] = Query(None, description="Filter by genre"),
    status: Optional[str] = Query(None, description="Filter by status")
):
    """Get games with optional filtering"""
    try:
        games = await DatabaseManager.get_games(genre=genre, status=status)
        return games
    except Exception as e:
        logger.error(f"Error getting games: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.get("/search")
async def search_items(q: str = Query(..., description="Search query")):
    """Search across games and startups"""
    try:
        if not q.strip():
            return SearchResponse(results=[], total=0)
        
        results = await DatabaseManager.search_items(q.strip())
        
        # Convert to SearchResult objects
        search_results = [
            SearchResult(
                id=item["id"],
                name=item["name"],
                type=item["type"],
                category=item["category"],
                description=item.get("description")
            )
            for item in results
        ]
        
        return SearchResponse(results=search_results, total=len(search_results))
    except Exception as e:
        logger.error(f"Error searching: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

@router.post("/contact")
async def create_contact(contact: ContactCreate):
    """Handle contact form submissions"""
    try:
        # Validate required fields
        if not all([contact.name, contact.email, contact.subject, contact.message]):
            raise HTTPException(status_code=400, detail="All fields are required")
        
        # Create contact entry
        contact_data = contact.dict()
        contact_data["status"] = "new"
        
        contact_id = await DatabaseManager.create_contact(contact_data)
        
        logger.info(f"New contact submission from {contact.name} ({contact.email})")
        
        return ContactResponse(
            success=True,
            message="Message sent successfully! I'll get back to you soon.",
            id=f"contact_{contact_id}"
        )
    except HTTPException:
        raise
    except Exception as e:
        logger.error(f"Error creating contact: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")

# Stats endpoint for fun
@router.get("/stats")
async def get_stats():
    """Get general stats"""
    try:
        projects = await DatabaseManager.get_projects()
        games = await DatabaseManager.get_games()
        partners = await DatabaseManager.get_partners()
        
        total_gaming_hours = sum(game.get("hours", 0) for game in games)
        active_projects = len([p for p in projects if p.get("status") == "active"])
        online_partners = len([p for p in partners if p.get("status") == "online"])
        
        return {
            "total_projects": len(projects),
            "active_projects": active_projects,
            "total_games": len(games),
            "total_gaming_hours": total_gaming_hours,
            "total_partners": len(partners),
            "online_partners": online_partners
        }
    except Exception as e:
        logger.error(f"Error getting stats: {e}")
        raise HTTPException(status_code=500, detail="Internal server error")