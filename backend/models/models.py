import uuid
from sqlalchemy import Column, String, DateTime, func, ForeignKey, Boolean
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy.orm import relationship
from db_connection import get_engine

# ===============================
# SQLAlchemy Base Class
# Base class for all database models
# Provides common functionality for ORM mapping
# ===============================
Base = declarative_base()

# ===============================
# Account Model
# Represents user accounts with authentication credentials
# Stores login information and basic account details
# Used for user authentication and authorization
# ===============================
class Account(Base):
    __tablename__ = "account"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), unique=True, nullable=False, index=True)
    password = Column(String(255), nullable=False)  # Will store hashed password
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    last_login = Column(DateTime(timezone=True), nullable=True)
    
    # Relationship with Profile
    profile = relationship("Profile", back_populates="account", uselist=False, cascade="all, delete-orphan")

# ===============================
# Profile Model
# Extended user profile information linked to Account
# Stores detailed personal information and preferences
# Used for user profile management and data display
# ===============================
class Profile(Base):
    __tablename__ = "profile"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    account_id = Column(UUID(as_uuid=True), ForeignKey("account.id"), nullable=False, unique=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False)
    gender = Column(String(20), nullable=True)
    phone_number = Column(String(20), nullable=True)
    street_address = Column(String(255), nullable=True)
    city = Column(String(100), nullable=True)
    state = Column(String(100), nullable=True)
    zip_code = Column(String(20), nullable=True)
    country = Column(String(100), nullable=True)
    bio = Column(String(1000), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())
    
    # Relationship with Account
    account = relationship("Account", back_populates="profile")

# ===============================
# User Model
# Data storage model for user records managed by admins
# Stores comprehensive user information with profile pictures
# Used for user data management and record keeping
# ===============================
class User(Base):
    __tablename__ = "users"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(100), nullable=False, index=True)
    phone_number = Column(String(20), nullable=True)
    gender = Column(String(10), nullable=True)  # male or female
    profile_picture = Column(String(500), nullable=True)  # URL of the saved picture
    street_address = Column(String(255), nullable=True)
    city = Column(String(100), nullable=True)
    state = Column(String(100), nullable=True)
    zip_code = Column(String(20), nullable=True)
    country = Column(String(100), nullable=True)
    bio = Column(String(1000), nullable=True)
    status = Column(String(10), nullable=False, default="active")  # active or inactive
    added_by = Column(UUID(as_uuid=True), ForeignKey("account.id"), nullable=False, index=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationship with Account (who added this user)
    account = relationship("Account", foreign_keys=[added_by])

# ===============================
# Email Verification Model
# Stores email verification tokens and status for new user registrations
# Ensures only verified email addresses can complete registration
# ===============================
class EmailVerification(Base):
    __tablename__ = "email_verifications"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    email = Column(String(100), nullable=False, index=True)
    verification_token = Column(String(255), nullable=False, unique=True, index=True)
    expires_at = Column(DateTime(timezone=True), nullable=False)
    verified = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationship with Account (if verification is linked to an account)
    account_id = Column(UUID(as_uuid=True), ForeignKey("account.id"), nullable=True, index=True)
    account = relationship("Account", foreign_keys=[account_id])

# ===============================
# Password Reset Model
# Stores password reset tokens and status for forgotten passwords
# Allows users to reset passwords via email verification
# ===============================
class PasswordReset(Base):
    __tablename__ = "password_resets"
    
    id = Column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4, index=True)
    email = Column(String(100), nullable=False, index=True)
    reset_token = Column(String(255), nullable=False, unique=True, index=True)
    expires_at = Column(DateTime(timezone=True), nullable=False)
    used = Column(Boolean, default=False, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    
    # Relationship with Account
    account_id = Column(UUID(as_uuid=True), ForeignKey("account.id"), nullable=True, index=True)
    account = relationship("Account", foreign_keys=[account_id])

# ===============================
# Database Table Creation Function
# Creates all database tables based on model definitions
# Called during application startup to ensure schema exists
# ===============================
def create_tables():
    Base.metadata.create_all(bind=get_engine())
