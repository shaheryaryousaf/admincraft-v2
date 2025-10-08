from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from datetime import datetime
from typing import Optional
from models.models import Account, Profile
from schemas.schemas import AccountRegister, AccountResponse, AccountLogin, LoginResponse, PasswordUpdate, ProfileResponse, ProfileUpdate, RegistrationResponse, EmailVerificationResponse, PasswordResetRequest, PasswordResetConfirmation, PasswordResetResponse
from pydantic import BaseModel
from utils.auth_utils import get_db, hash_password, verify_password, create_access_token, get_current_account_id
from utils.password_utils import get_password_requirements

# ===============================
# Authentication API Router
# Handles user authentication, registration, and profile management
# Provides JWT-based authentication and user account operations
# ===============================
router = APIRouter(prefix="/api", tags=["Authentication"])

# Security scheme
security = HTTPBearer()

# ===============================
# Authentication Dependency Function
# Validates JWT token and returns authenticated account
# Used by protected endpoints to ensure user authentication
# ===============================
def get_current_account(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    """Get current authenticated account from JWT token"""
    token = credentials.credentials
    account_id = get_current_account_id(token)
    
    if not account_id:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    account = db.query(Account).filter(Account.id == account_id).first()
    if not account:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Account not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return account

# ===============================
# User Registration Endpoint
# Creates new user account with profile and password validation
# Validates email uniqueness and password strength requirements
# Automatically creates associated profile record
# ===============================
@router.post("/register", response_model=RegistrationResponse, status_code=status.HTTP_201_CREATED)
async def register_account(account_data: AccountRegister, db: Session = Depends(get_db)):
    """Register a new account and send email verification"""
    
    # Check if email already exists
    existing_account = db.query(Account).filter(Account.email == account_data.email).first()
    if existing_account:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Check if email verification already exists
    from models.models import EmailVerification
    existing_verification = db.query(EmailVerification).filter(
        EmailVerification.email == account_data.email,
        EmailVerification.verified == False
    ).first()
    
    if existing_verification:
        # If verification exists but not verified, delete old one
        db.delete(existing_verification)
        db.commit()
    
    # Hash the password
    hashed_password = hash_password(account_data.password)
    
    # Create new account (but don't commit yet)
    new_account = Account(
        full_name=account_data.full_name,
        email=account_data.email,
        password=hashed_password
    )
    
    db.add(new_account)
    db.commit()
    db.refresh(new_account)
    
    # Create profile record for the account
    try:
        new_profile = Profile(
            account_id=new_account.id,
            full_name=new_account.full_name,
            email=new_account.email
        )
        
        db.add(new_profile)
        db.commit()
        db.refresh(new_profile)
        
    except Exception as e:
        # If profile creation fails, rollback the account creation
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to create profile"
        )
    
    # Generate verification token and send email
    try:
        from utils.email_utils import generate_verification_token, get_token_expiration, send_verification_email
        
        verification_token = generate_verification_token()
        expires_at = get_token_expiration(24)  # 24 hours
        
        # Create email verification record
        email_verification = EmailVerification(
            email=account_data.email,
            verification_token=verification_token,
            expires_at=expires_at,
            account_id=new_account.id
        )
        
        db.add(email_verification)
        db.commit()
        
        # Send verification email
        email_sent = send_verification_email(account_data.email, verification_token)
        
        return RegistrationResponse(
            success=True,
            message="Registration successful! Please check your email to verify your account.",
            email=account_data.email,
            verification_required=True,
            verification_sent=email_sent
        )
        
    except Exception as e:
        # If email sending fails, still return success but with warning
        return RegistrationResponse(
            success=True,
            message="Registration successful! However, verification email could not be sent. Please contact support.",
            email=account_data.email,
            verification_required=True,
            verification_sent=False
        )

# ===============================
# User Login Endpoint
# Authenticates user credentials and returns JWT token
# Validates email/password combination and updates last login
# Returns access token for subsequent API calls
# ===============================
@router.post("/login", response_model=LoginResponse)
async def login_account(login_data: AccountLogin, db: Session = Depends(get_db)):
    """Login account and return JWT token"""
    
    # Find account by email
    account = db.query(Account).filter(Account.email == login_data.email).first()
    
    if not account:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Verify password
    if not verify_password(login_data.password, account.password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid email or password"
        )
    
    # Check email verification
    from models.models import EmailVerification
    email_verified = db.query(EmailVerification).filter(
        EmailVerification.email == login_data.email,
        EmailVerification.verified == True
    ).first()
    
    if not email_verified:
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Please verify your email address before logging in. Check your inbox for verification email."
        )
    
    # Update last login
    from datetime import timezone
    account.last_login = datetime.now(timezone.utc)
    db.commit()
    
    # Create JWT token
    token_data = {
        "sub": str(account.id),
        "email": account.email,
        "name": account.full_name
    }
    access_token = create_access_token(data=token_data)
    
    return LoginResponse(
        id=account.id,
        name=account.full_name,
        email=account.email,
        token=access_token
    )

# ===============================
# Password Requirements Endpoint
# Returns password validation rules for frontend validation
# Helps frontend implement real-time password strength checking
# ===============================
@router.get("/password-requirements")
async def get_password_requirements_endpoint():
    """Get password requirements for frontend validation"""
    return get_password_requirements()

# ===============================
# Email Verification Endpoint
# Verifies email addresses using verification tokens
# Completes the registration process after email verification
# ===============================
@router.get("/verify-email", response_model=EmailVerificationResponse)
async def verify_email(token: str, db: Session = Depends(get_db)):
    """Verify email address using verification token"""
    
    from utils.email_utils import is_verification_token_valid, complete_email_verification
    
    # Check if token is valid
    is_valid, email, error_message = is_verification_token_valid(token, db)
    
    if not is_valid:
        return EmailVerificationResponse(
            success=False,
            message=error_message or "Invalid verification token",
            email=email
        )
    
    # Complete verification
    success, message = complete_email_verification(token, db=db)
    
    if success:
        return EmailVerificationResponse(
            success=True,
            message="Email verified successfully! You can now log in to your account.",
            email=email,
            verified=True
        )
    else:
        return EmailVerificationResponse(
            success=False,
            message=message,
            email=email,
            verified=False
        )

# ===============================
# Resend Verification Email Endpoint
# Resends verification email for unverified accounts
# Useful when users don't receive the initial verification email
# ===============================
@router.post("/resend-verification")
async def resend_verification_email(email: str, db: Session = Depends(get_db)):
    """Resend verification email for unverified account"""
    
    from models.models import EmailVerification
    from utils.email_utils import generate_verification_token, get_token_expiration, send_verification_email
    
    # Check if account exists
    account = db.query(Account).filter(Account.email == email).first()
    if not account:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Account not found"
        )
    
    # Check if already verified
    verified_check = db.query(EmailVerification).filter(
        EmailVerification.email == email,
        EmailVerification.verified == True
    ).first()
    
    if verified_check:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already verified"
        )
    
    # Delete old verification if exists
    old_verification = db.query(EmailVerification).filter(
        EmailVerification.email == email,
        EmailVerification.verified == False
    ).first()
    
    if old_verification:
        db.delete(old_verification)
        db.commit()
    
    # Create new verification
    verification_token = generate_verification_token()
    expires_at = get_token_expiration(24)  # 24 hours
    
    email_verification = EmailVerification(
        email=email,
        verification_token=verification_token,
        expires_at=expires_at,
        account_id=account.id
    )
    
    db.add(email_verification)
    db.commit()
    
    # Send verification email
    email_sent = send_verification_email(email, verification_token)
    
    if email_sent:
        return {
            "success": True,
            "message": "Verification email sent successfully! Please check your inbox.",
            "email": email
        }
    else:
        return {
            "success": False,
            "message": "Failed to send verification email. Please try again later.",
            "email": email
        }

# ===============================
# Password Reset Request Endpoint
# Initiates password reset process by sending reset email
# Creates reset token and sends email with reset link
# ===============================
@router.post("/forgot-password", response_model=PasswordResetResponse)
async def forgot_password(reset_data: PasswordResetRequest, db: Session = Depends(get_db)):
    """Request password reset - sends reset email"""
    
    # Check if account exists
    account = db.query(Account).filter(Account.email == reset_data.email).first()
    if not account:
        # For security, don't reveal if email exists or not
        return PasswordResetResponse(
            success=True,
            message="If an account with this email exists, a password reset link has been sent.",
            email=reset_data.email
        )
    
    # Check if email is verified
    from models.models import EmailVerification
    email_verified = db.query(EmailVerification).filter(
        EmailVerification.email == reset_data.email,
        EmailVerification.verified == True
    ).first()
    
    if not email_verified:
        return PasswordResetResponse(
            success=False,
            message="Please verify your email address before requesting a password reset.",
            email=reset_data.email
        )
    
    # Delete old reset requests for this email
    from models.models import PasswordReset
    old_resets = db.query(PasswordReset).filter(
        PasswordReset.email == reset_data.email,
        PasswordReset.used == False
    ).all()
    
    for old_reset in old_resets:
        db.delete(old_reset)
    db.commit()
    
    # Generate reset token and send email
    try:
        from utils.email_utils import generate_verification_token, get_token_expiration, send_password_reset_email
        
        reset_token = generate_verification_token()
        expires_at = get_token_expiration(1)  # 1 hour expiration
        
        # Create password reset record
        password_reset = PasswordReset(
            email=reset_data.email,
            reset_token=reset_token,
            expires_at=expires_at,
            account_id=account.id
        )
        
        db.add(password_reset)
        db.commit()
        
        # Send reset email
        email_sent = send_password_reset_email(reset_data.email, reset_token)
        
        return PasswordResetResponse(
            success=True,
            message="Password reset link sent to your email. Please check your inbox.",
            email=reset_data.email
        )
        
    except Exception as e:
        return PasswordResetResponse(
            success=False,
            message="Failed to send password reset email. Please try again later.",
            email=reset_data.email
        )

# ===============================
# Password Reset Confirmation Endpoint
# Confirms password reset with new password
# Validates reset token and updates user password
# ===============================
@router.post("/reset-password", response_model=PasswordResetResponse)
async def reset_password(reset_data: PasswordResetConfirmation, db: Session = Depends(get_db)):
    """Reset password using reset token"""
    
    from utils.email_utils import is_password_reset_token_valid, complete_password_reset
    
    # Check if token is valid
    is_valid, email, error_message = is_password_reset_token_valid(reset_data.token, db)
    
    if not is_valid:
        return PasswordResetResponse(
            success=False,
            message=error_message or "Invalid reset token",
            email=email
        )
    
    # Complete password reset
    success, message = complete_password_reset(reset_data.token, reset_data.new_password, db=db)
    
    if success:
        return PasswordResetResponse(
            success=True,
            message="Password reset successfully! You can now log in with your new password.",
            email=email
        )
    else:
        return PasswordResetResponse(
            success=False,
            message=message,
            email=email
        )

# ===============================
# Get User Profile Endpoint
# Retrieves authenticated user's profile information
# Returns complete profile data including personal details
# ===============================
@router.get("/profile", response_model=ProfileResponse)
async def get_profile(
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Get account profile - requires authentication"""
    
    profile = db.query(Profile).filter(Profile.account_id == current_account.id).first()
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    return profile

# ===============================
# Update User Profile Endpoint
# Updates authenticated user's profile information
# Validates input data and applies field-level validation
# ===============================
@router.put("/profile", response_model=ProfileResponse)
async def update_profile(
    profile_data: ProfileUpdate,
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Update account profile - requires authentication"""
    
    profile = db.query(Profile).filter(Profile.account_id == current_account.id).first()
    
    if not profile:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Profile not found"
        )
    
    try:
        # Update text fields with validation
        if profile_data.full_name is not None:
            profile.full_name = profile_data.full_name
        
        if profile_data.gender is not None:
            profile.gender = profile_data.gender
        
        if profile_data.phone_number is not None:
            profile.phone_number = profile_data.phone_number
        
        if profile_data.zip_code is not None:
            profile.zip_code = profile_data.zip_code
        
        if profile_data.bio is not None:
            profile.bio = profile_data.bio
        
        # Update other fields
        if profile_data.street_address is not None:
            profile.street_address = profile_data.street_address
        if profile_data.city is not None:
            profile.city = profile_data.city
        if profile_data.state is not None:
            profile.state = profile_data.state
        if profile_data.country is not None:
            profile.country = profile_data.country
        
        # Update the updated_at timestamp
        from datetime import timezone
        profile.updated_at = datetime.now(timezone.utc)
        
        db.commit()
        db.refresh(profile)
        
        return profile
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="Failed to update profile"
        )

# ===============================
# Update Password Endpoint
# Changes user's password with current password verification
# Validates new password strength and ensures it's different from current
# ===============================
@router.put("/update-password")
async def update_password(
    password_data: PasswordUpdate,
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Update account password - requires authentication"""
    
    # Verify current password
    if not verify_password(password_data.current_password, current_account.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Current password is incorrect"
        )
    
    # Check if new password is different from current password
    if verify_password(password_data.new_password, current_account.password):
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="New password must be different from current password"
        )
    
    # Hash the new password
    new_hashed_password = hash_password(password_data.new_password)
    
    # Update the password
    current_account.password = new_hashed_password
    db.commit()
    
    return {"message": "Password updated successfully"}


