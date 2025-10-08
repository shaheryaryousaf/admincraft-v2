from fastapi import APIRouter

# ===============================
# General API Router
# Handles general utility endpoints and system information
# Currently contains no endpoints as health check is handled in main.py
# ===============================
router = APIRouter(prefix="/api", tags=["General"])

