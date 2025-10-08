from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime, timezone
from models.models import create_tables
from apis.auth import router as auth_router
from apis.general import router as general_router
from apis.users import router as users_router

# ===============================
# FastAPI Application Instance
# Main application entry point that configures all routes and middleware
# Sets up database tables, includes API routers, and mounts static files
# ===============================
app = FastAPI(
    title="Admin Backend API",
    version="1.0.0",
    description="A comprehensive admin backend with authentication and CRUD operations",
    contact={
        "name": "Shaheryar Yousaf",
        "email": "shaheryaryousaf1996@gmail.com",
        "url": "https://github.com/shaheryaryousaf",
    },
    license_info={
        "name": "MIT",
        "url": "https://github.com/shaheryaryousaf",
    },
)

# ===============================
# CORS Middleware Configuration
# Enables cross-origin requests from frontend applications
# Allows communication between frontend and backend on different ports
# ===============================
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ===============================
# Database Initialization Event
# Creates all database tables on application startup
# Ensures database schema is ready before handling requests
# ===============================
@app.on_event("startup")
async def startup_event():
    create_tables()

# ===============================
# API Router Registration
# Includes all API endpoints from different modules
# Organizes endpoints by functionality (auth, general, users)
# ===============================
app.include_router(auth_router)
app.include_router(general_router)
app.include_router(users_router)

# ===============================
# Static Files Mount
# Serves uploaded profile pictures and other static files
# Allows direct access to uploaded images via /uploads/ URL path
# ===============================
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

# ===============================
# Root Endpoint
# Welcome endpoint that returns basic API information
# Used for health checks and API discovery
# ===============================
@app.get("/")
async def root():
    return {"message": "Welcome to Admin Backend API"}

# ===============================
# Health Check Endpoint
# Returns API health status for monitoring and load balancers
# Used by deployment systems to verify API availability
# ===============================
@app.get("/health")
async def health_check():
    """Enhanced health check with comprehensive system status"""
    from db_connection import test_connection
    
    # Check database connection
    db_connected, db_message = test_connection()
    
    return {
        "status": "healthy" if db_connected else "unhealthy",
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "version": "1.0.0",
        "database": "connected" if db_connected else "disconnected",
        "database_message": db_message,
        "uptime": "running"  # You can implement actual uptime calculation if needed
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
