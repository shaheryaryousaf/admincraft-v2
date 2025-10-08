import os
from dotenv import load_dotenv

# ===============================
# Environment Variables Loader
# Loads environment variables from .env file
# Ensures configuration is available throughout the application
# ===============================
load_dotenv()

# ===============================
# Database Configuration
# Defines database connection URL from environment variables
# Falls back to default PostgreSQL connection if not specified
# ===============================
DATABASE_URL = os.getenv("DATABASE_URL", "postgresql://postgres:postgres@localhost:5432/admincraft")

