from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
from dotenv import load_dotenv

from app.routes import employee_routes, attendance_routes

load_dotenv()

app = FastAPI(
    title="HRMS Lite API",
    description="Human Resource Management System Lite",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, replace with frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB connection
@app.on_event("startup")
async def startup_db_client():
    mongodb_uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    app.mongodb_client = AsyncIOMotorClient(mongodb_uri)
    app.mongodb = app.mongodb_client["hrms_lite"]
    
    # Create indexes
    await app.mongodb["employees"].create_index("employeeId", unique=True)
    await app.mongodb["employees"].create_index("email", unique=True)
    await app.mongodb["attendances"].create_index([("employeeId", 1), ("date", 1)], unique=True)
    print("Connected to MongoDB")

@app.on_event("shutdown")
async def shutdown_db_client():
    app.mongodb_client.close()
    print("Disconnected from MongoDB")

# Include routers
app.include_router(employee_routes.router, prefix="/api/employees", tags=["Employees"])
app.include_router(attendance_routes.router, prefix="/api/attendance", tags=["Attendance"])

@app.get("/")
async def root():
    return {
        "message": "HRMS Lite API",
        "version": "1.0.0",
        "status": "running",
        "endpoints": {
            "employees": "/api/employees",
            "attendance": "/api/attendance",
            "docs": "/docs"
        }
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "database": "connected"}