from fastapi import FastAPI
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path
from .database import DatabaseManager
from .routes import router

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# Create the main app
app = FastAPI(
    title="Lokrogamer API",
    description="API for Lokrogamer's homepage - streamer and developer portfolio",
    version="1.0.0"
)

# Include routes
app.include_router(router)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    """Initialize database on startup"""
    try:
        logger.info("Starting Lokrogamer API...")
        await DatabaseManager.seed_data()
        logger.info("Lokrogamer API started successfully!")
    except Exception as e:
        logger.error(f"Failed to start API: {e}")
        raise

@app.on_event("shutdown")
async def shutdown_event():
    """Cleanup on shutdown"""
    logger.info("Shutting down Lokrogamer API...")

# Root endpoint for health check
@app.get("/")
async def root():
    return {
        "message": "Lokrogamer API", 
        "status": "running",
        "version": "1.0.0",
        "docs": "/docs"
    }