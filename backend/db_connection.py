from sqlalchemy import create_engine, text
from db_config import DATABASE_URL

# ===============================
# Database Engine Creation
# Creates SQLAlchemy engine for database connections
# Uses connection pooling for efficient database access
# ===============================
engine = create_engine(DATABASE_URL)

# ===============================
# Database Connection Test Function
# Tests database connectivity and returns connection status
# Used for health checks and troubleshooting database issues
# ===============================
def test_connection():
    """Test database connection"""
    try:
        with engine.connect() as connection:
            result = connection.execute(text("SELECT 1"))
            return True, "Database connection successful"
    except Exception as e:
        return False, f"Database connection failed: {str(e)}"

# ===============================
# Database Engine Getter Function
# Returns the configured database engine instance
# Used by models and other modules for database operations
# ===============================
def get_engine():
    """Get database engine"""
    return engine

