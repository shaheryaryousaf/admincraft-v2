from pydantic import BaseModel, EmailStr, validator
from datetime import datetime
from typing import Optional
import uuid
import re

# ===============================
# Account Registration Schema
# Validates user registration data with comprehensive password validation
# Ensures password strength and confirmation matching
# ===============================
class AccountRegister(BaseModel):
    full_name: str
    email: EmailStr
    password: str
    confirm_password: str
    
    @validator('password')
    def validate_password(cls, v):
        # Common weak passwords to reject
        common_passwords = {
            'password', '123456', '123456789', 'qwerty', 'abc123', 
            'password123', 'admin', 'letmein', 'welcome', 'monkey',
            '1234567890', 'password1', '123123', 'dragon', 'master'
        }
        
        if v.lower() in common_passwords:
            raise ValueError('Password is too common. Please choose a stronger password.')
        
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        
        if len(v) > 128:
            raise ValueError('Password must be less than 128 characters long')
        
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        
        # Check for special characters
        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', v):
            raise ValueError('Password must contain at least one special character')
        
        # Check for consecutive characters (like "abc" or "123")
        if re.search(r'(.)\1{2,}', v):
            raise ValueError('Password cannot contain more than 2 consecutive identical characters')
        
        # Check for common patterns
        if re.search(r'(012|123|234|345|456|567|678|789|890)', v):
            raise ValueError('Password cannot contain sequential numbers')
        
        return v
    
    @validator('confirm_password')
    def passwords_match(cls, v, values, **kwargs):
        if 'password' in values and v != values['password']:
            raise ValueError('Passwords do not match')
        return v
    
    @validator('full_name')
    def validate_full_name(cls, v):
        if len(v.strip()) < 2:
            raise ValueError('Full name must be at least 2 characters long')
        return v.strip()

# ===============================
# Account Login Schema
# Validates user login credentials
# Simple schema for email and password authentication
# ===============================
class AccountLogin(BaseModel):
    email: EmailStr
    password: str

# ===============================
# Account Response Schema
# Returns account data after successful operations
# Excludes sensitive information like passwords
# ===============================
class AccountResponse(BaseModel):
    id: uuid.UUID
    full_name: str
    email: str
    created_at: datetime
    last_login: Optional[datetime] = None
    
    class Config:
        from_attributes = True

# ===============================
# Password Update Schema
# Validates password change requests with current password verification
# Ensures new password meets security requirements
# ===============================
class PasswordUpdate(BaseModel):
    current_password: str
    new_password: str
    confirm_new_password: str
    
    @validator('new_password')
    def validate_new_password(cls, v):
        # Common weak passwords to reject
        common_passwords = {
            'password', '123456', '123456789', 'qwerty', 'abc123', 
            'password123', 'admin', 'letmein', 'welcome', 'monkey',
            '1234567890', 'password1', '123123', 'dragon', 'master'
        }
        
        if v.lower() in common_passwords:
            raise ValueError('Password is too common. Please choose a stronger password.')
        
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        
        if len(v) > 128:
            raise ValueError('Password must be less than 128 characters long')
        
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        
        # Check for special characters
        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', v):
            raise ValueError('Password must contain at least one special character')
        
        # Check for consecutive characters (like "abc" or "123")
        if re.search(r'(.)\1{2,}', v):
            raise ValueError('Password cannot contain more than 2 consecutive identical characters')
        
        # Check for common patterns
        if re.search(r'(012|123|234|345|456|567|678|789|890)', v):
            raise ValueError('Password cannot contain sequential numbers')
        
        return v
    
    @validator('confirm_new_password')
    def passwords_match(cls, v, values, **kwargs):
        if 'new_password' in values and v != values['new_password']:
            raise ValueError('New passwords do not match')
        return v

# ===============================
# Profile Update Schema
# Validates profile update data with field-specific validation
# Supports partial updates with optional fields
# ===============================
class ProfileUpdate(BaseModel):
    full_name: Optional[str] = None
    gender: Optional[str] = None
    phone_number: Optional[str] = None
    street_address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None
    
    @validator('full_name')
    def validate_full_name(cls, v):
        if v is not None and len(v.strip()) < 2:
            raise ValueError('Full name must be at least 2 characters long')
        return v.strip() if v else v
    
    @validator('gender')
    def validate_gender(cls, v):
        if v is not None:
            valid_genders = ['male', 'female', 'other', 'prefer_not_to_say']
            if v.lower() not in valid_genders:
                raise ValueError('Gender must be one of: male, female, other, prefer_not_to_say')
        return v.lower() if v else v
    
    @validator('phone_number')
    def validate_phone_number(cls, v):
        if v is not None:
            # Basic phone number validation (digits, spaces, dashes, parentheses, plus)
            import re
            if not re.match(r'^[\+]?[0-9\s\-\(\)]{10,20}$', v):
                raise ValueError('Invalid phone number format')
        return v
    
    @validator('zip_code')
    def validate_zip_code(cls, v):
        if v is not None:
            import re
            # Basic zip code validation (5 digits or 5+4 format)
            if not re.match(r'^\d{5}(-\d{4})?$', v):
                raise ValueError('Invalid zip code format (use 12345 or 12345-6789)')
        return v
    
    @validator('bio')
    def validate_bio(cls, v):
        if v is not None and len(v) > 1000:
            raise ValueError('Bio must be less than 1000 characters')
        return v

# ===============================
# Profile Response Schema
# Returns complete profile data after successful operations
# Includes all profile fields with proper data types
# ===============================
class ProfileResponse(BaseModel):
    id: uuid.UUID
    account_id: uuid.UUID
    full_name: str
    email: str
    gender: Optional[str] = None
    phone_number: Optional[str] = None
    street_address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None
    created_at: datetime
    updated_at: datetime
    
    class Config:
        from_attributes = True

# ===============================
# Login Response Schema
# Returns user data and JWT token after successful login
# Provides authentication token for subsequent API calls
# ===============================
class LoginResponse(BaseModel):
    id: uuid.UUID
    name: str
    email: str
    token: str
    
    class Config:
        from_attributes = True

# ===============================
# User Creation Schema
# Validates data for creating new user records
# Includes comprehensive field validation for user management
# ===============================
class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    phone_number: Optional[str] = None
    gender: Optional[str] = None
    profile_picture: Optional[str] = None
    street_address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None
    status: Optional[str] = "active"
    
    @validator('full_name')
    def validate_full_name(cls, v):
        if len(v.strip()) < 2:
            raise ValueError('Full name must be at least 2 characters long')
        return v.strip()
    
    @validator('gender')
    def validate_gender(cls, v):
        if v is not None:
            valid_genders = ['male', 'female']
            if v.lower() not in valid_genders:
                raise ValueError('Gender must be either male or female')
        return v.lower() if v else v
    
    @validator('phone_number')
    def validate_phone_number(cls, v):
        if v is not None:
            import re
            if not re.match(r'^[\+]?[0-9\s\-\(\)]{10,20}$', v):
                raise ValueError('Invalid phone number format')
        return v
    
    @validator('zip_code')
    def validate_zip_code(cls, v):
        if v is not None:
            import re
            if not re.match(r'^\d{5}(-\d{4})?$', v):
                raise ValueError('Invalid zip code format (use 12345 or 12345-6789)')
        return v
    
    @validator('bio')
    def validate_bio(cls, v):
        if v is not None and len(v) > 1000:
            raise ValueError('Bio must be less than 1000 characters')
        return v
    
    @validator('status')
    def validate_status(cls, v):
        if v is not None:
            valid_statuses = ['active', 'inactive']
            if v.lower() not in valid_statuses:
                raise ValueError('Status must be either active or inactive')
        return v.lower() if v else v
    
    @validator('profile_picture')
    def validate_profile_picture(cls, v):
        if v is not None and len(v) > 500:
            raise ValueError('Profile picture URL must be less than 500 characters')
        return v

# ===============================
# User Response Schema
# Returns complete user data after successful operations
# Includes all user fields with proper data types and relationships
# ===============================
class UserResponse(BaseModel):
    id: uuid.UUID
    full_name: str
    email: str
    phone_number: Optional[str] = None
    gender: Optional[str] = None
    profile_picture: Optional[str] = None
    street_address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    country: Optional[str] = None
    bio: Optional[str] = None
    status: str
    added_by: uuid.UUID
    created_at: datetime
    
    class Config:
        from_attributes = True

# ===============================
# Email Verification Request Schema
# Validates email verification token requests
# Used for verifying email addresses during registration
# ===============================
class EmailVerificationRequest(BaseModel):
    token: str
    
    @validator('token')
    def validate_token(cls, v):
        if not v or len(v.strip()) == 0:
            raise ValueError('Verification token is required')
        return v.strip()

# ===============================
# Email Verification Response Schema
# Returns email verification status and details
# Provides feedback on verification success or failure
# ===============================
class EmailVerificationResponse(BaseModel):
    success: bool
    message: str
    email: Optional[str] = None
    verified: Optional[bool] = None

# ===============================
# Registration Response Schema
# Returns registration status with verification requirement
# Indicates that email verification is needed to complete registration
# ===============================
class RegistrationResponse(BaseModel):
    success: bool
    message: str
    email: str
    verification_required: bool = True
    verification_sent: bool = False

# ===============================
# Password Reset Request Schema
# Validates password reset requests by email
# Used for initiating password reset process
# ===============================
class PasswordResetRequest(BaseModel):
    email: EmailStr
    
    @validator('email')
    def validate_email(cls, v):
        if not v or len(v.strip()) == 0:
            raise ValueError('Email is required')
        return v.strip().lower()

# ===============================
# Password Reset Confirmation Schema
# Validates password reset confirmation with new password
# Ensures new password meets security requirements
# ===============================
class PasswordResetConfirmation(BaseModel):
    token: str
    new_password: str
    confirm_new_password: str
    
    @validator('token')
    def validate_token(cls, v):
        if not v or len(v.strip()) == 0:
            raise ValueError('Reset token is required')
        return v.strip()
    
    @validator('new_password')
    def validate_new_password(cls, v):
        # Common weak passwords to reject
        common_passwords = {
            'password', '123456', '123456789', 'qwerty', 'abc123', 
            'password123', 'admin', 'letmein', 'welcome', 'monkey',
            '1234567890', 'password1', '123123', 'dragon', 'master'
        }
        
        if v.lower() in common_passwords:
            raise ValueError('Password is too common. Please choose a stronger password.')
        
        if len(v) < 8:
            raise ValueError('Password must be at least 8 characters long')
        
        if len(v) > 128:
            raise ValueError('Password must be less than 128 characters long')
        
        if not any(c.isupper() for c in v):
            raise ValueError('Password must contain at least one uppercase letter')
        
        if not any(c.islower() for c in v):
            raise ValueError('Password must contain at least one lowercase letter')
        
        if not any(c.isdigit() for c in v):
            raise ValueError('Password must contain at least one digit')
        
        # Check for special characters
        if not re.search(r'[!@#$%^&*(),.?":{}|<>]', v):
            raise ValueError('Password must contain at least one special character')
        
        # Check for consecutive characters (like "abc" or "123")
        if re.search(r'(.)\1{2,}', v):
            raise ValueError('Password cannot contain more than 2 consecutive identical characters')
        
        # Check for common patterns
        if re.search(r'(012|123|234|345|456|567|678|789|890)', v):
            raise ValueError('Password cannot contain sequential numbers')
        
        return v
    
    @validator('confirm_new_password')
    def passwords_match(cls, v, values, **kwargs):
        if 'new_password' in values and v != values['new_password']:
            raise ValueError('New passwords do not match')
        return v

# ===============================
# Password Reset Response Schema
# Returns password reset status and details
# Provides feedback on reset success or failure
# ===============================
class PasswordResetResponse(BaseModel):
    success: bool
    message: str
    email: Optional[str] = None
