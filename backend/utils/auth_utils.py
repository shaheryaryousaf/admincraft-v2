import bcrypt
import jwt
from datetime import datetime, timedelta
from typing import Optional
from sqlalchemy.orm import sessionmaker, Session
from db_connection import get_engine
import os
from dotenv import load_dotenv

# ===============================
# Environment Variables Loader
# Loads environment variables from .env file
# Ensures JWT secret key and other configs are available
# ===============================
load_dotenv()

# ===============================
# Database Session Factory
# Creates SQLAlchemy session factory for database operations
# Manages database connections with proper cleanup
# ===============================
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=get_engine())

# ===============================
# Database Session Dependency
# Provides database session for dependency injection
# Ensures proper session cleanup after request completion
# ===============================
def get_db():
    """Get database session"""
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ===============================
# Password Hashing Function
# Securely hashes passwords using bcrypt with salt
# Provides strong protection against rainbow table attacks
# ===============================
def hash_password(password: str) -> str:
    """Hash password using bcrypt"""
    salt = bcrypt.gensalt()
    hashed = bcrypt.hashpw(password.encode('utf-8'), salt)
    return hashed.decode('utf-8')

# ===============================
# Password Verification Function
# Verifies plain text password against stored hash
# Uses bcrypt for secure password comparison
# ===============================
def verify_password(password: str, hashed_password: str) -> bool:
    """Verify password against hash"""
    return bcrypt.checkpw(password.encode('utf-8'), hashed_password.encode('utf-8'))

# ===============================
# JWT Configuration Constants
# Defines JWT secret key, algorithm, and token expiration
# Configurable through environment variables for security
# ===============================
SECRET_KEY = os.getenv("JWT_SECRET_KEY", "your-secret-key-change-in-production")
ALGORITHM = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 30

# ===============================
# JWT Token Creation Function
# Creates signed JWT access tokens with expiration
# Includes user data and configurable expiration time
# ===============================
def create_access_token(data: dict, expires_delta: Optional[timedelta] = None) -> str:
    """Create JWT access token"""
    from datetime import timezone
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.now(timezone.utc) + expires_delta
    else:
        expire = datetime.now(timezone.utc) + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)
    
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

# ===============================
# JWT Token Verification Function
# Verifies JWT token signature and expiration
# Returns token payload if valid, None if invalid or expired
# ===============================
def verify_token(token: str) -> Optional[dict]:
    """Verify JWT token and return payload"""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        return None
    except jwt.JWTError:
        return None

# ===============================
# Account ID Extraction Function
# Extracts user account ID from JWT token payload
# Used for identifying authenticated users in requests
# ===============================
def get_current_account_id(token: str) -> Optional[str]:
    """Extract account ID from JWT token"""
    payload = verify_token(token)
    if payload:
        return payload.get("sub")
    return None

# ===============================
# Current Account Retrieval Function
# Gets complete account object from JWT token
# Queries database to return full account information
# ===============================
def get_current_account(token: str, db: Session):
    """Get current account from JWT token"""
    from models.models import Account
    account_id = get_current_account_id(token)
    if account_id:
        return db.query(Account).filter(Account.id == account_id).first()
    return None

