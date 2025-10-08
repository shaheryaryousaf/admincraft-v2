from fastapi import APIRouter, Depends, HTTPException, status as http_status, UploadFile, File, Form
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from sqlalchemy.orm import Session
from models.models import Account, User
from utils.auth_utils import get_db, get_current_account_id

router = APIRouter(prefix="/api", tags=["Users"])

# Security scheme
security = HTTPBearer()

# ===============================
# Authentication Dependency Function
# Validates JWT token and returns authenticated account
# Used by all user endpoints to ensure only logged-in users can access user data
# ===============================
def get_current_account(credentials: HTTPAuthorizationCredentials = Depends(security), db: Session = Depends(get_db)):
    """Get current authenticated account from JWT token"""
    token = credentials.credentials
    account_id = get_current_account_id(token)
    
    if not account_id:
        raise HTTPException(
            status_code=http_status.HTTP_401_UNAUTHORIZED,
            detail="Invalid authentication token",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    account = db.query(Account).filter(Account.id == account_id).first()
    if not account:
        raise HTTPException(
            status_code=http_status.HTTP_401_UNAUTHORIZED,
            detail="Account not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return account

# ===============================
# Create New User Endpoint
# Creates a new user record with profile picture upload support
# Uses multipart form data to handle file uploads for profile pictures
# Validates all input fields and ensures email uniqueness
# ===============================
@router.post("/users", status_code=http_status.HTTP_201_CREATED)
async def create_user(
    full_name: str = Form(...),
    email: str = Form(...),
    phone_number: str = Form(""),
    gender: str = Form(""),
    profile_picture: UploadFile = File(None),
    street_address: str = Form(""),
    city: str = Form(""),
    state: str = Form(""),
    zip_code: str = Form(""),
    country: str = Form(""),
    bio: str = Form(""),
    status: str = Form("active"),
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Create a new user record - requires authentication"""
    
    # Validate email format
    import re
    if not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email):
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Invalid email format"
        )
    
    # Validate gender
    if gender and gender.strip() and gender.lower() not in ['male', 'female']:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Gender must be either male or female"
        )
    
    # Validate status
    if status and status.strip() and status.lower() not in ['active', 'inactive']:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Status must be either active or inactive"
        )
    
    # Check if email already exists
    existing_user = db.query(User).filter(User.email == email).first()
    if existing_user:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Email already exists"
        )
    
    # Handle profile picture upload
    profile_picture_url = None
    if profile_picture is not None:
        # Save the file and get URL
        import os
        import uuid
        
        # Create uploads directory if it doesn't exist
        upload_dir = "uploads/profile_pictures"
        os.makedirs(upload_dir, exist_ok=True)
        
        # Generate unique filename
        file_extension = os.path.splitext(profile_picture.filename)[1] if profile_picture.filename else ".jpg"
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = os.path.join(upload_dir, unique_filename)
        
        # Save file
        with open(file_path, "wb") as buffer:
            content = await profile_picture.read()
            buffer.write(content)
        
        profile_picture_url = f"/uploads/profile_pictures/{unique_filename}"
    
    # Create new user
    new_user = User(
        full_name=full_name,
        email=email,
        phone_number=phone_number if phone_number.strip() else None,
        gender=gender.lower() if gender and gender.strip() else None,
        profile_picture=profile_picture_url,
        street_address=street_address if street_address.strip() else None,
        city=city if city.strip() else None,
        state=state if state.strip() else None,
        zip_code=zip_code if zip_code.strip() else None,
        country=country if country.strip() else None,
        bio=bio if bio.strip() else None,
        status=status.lower() if status and status.strip() else "active",
        added_by=current_account.id
    )
    
    db.add(new_user)
    db.commit()
    db.refresh(new_user)
    
    return {
        "id": str(new_user.id),
        "full_name": new_user.full_name,
        "email": new_user.email,
        "phone_number": new_user.phone_number,
        "gender": new_user.gender,
        "profile_picture": new_user.profile_picture,
        "street_address": new_user.street_address,
        "city": new_user.city,
        "state": new_user.state,
        "zip_code": new_user.zip_code,
        "country": new_user.country,
        "bio": new_user.bio,
        "status": new_user.status,
        "added_by": str(new_user.added_by),
        "created_at": new_user.created_at.isoformat()
    }

# ===============================
# Get All Users Endpoint
# Retrieves all user records from the database
# Returns a list of all users with complete details
# Used for displaying user lists in admin panels
# ===============================
@router.get("/users")
async def get_all_users(
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Get all users - requires authentication"""
    
    users = db.query(User).all()
    
    return {
        "users": [
            {
                "id": str(user.id),
                "full_name": user.full_name,
                "email": user.email,
                "phone_number": user.phone_number,
                "gender": user.gender,
                "profile_picture": user.profile_picture,
                "street_address": user.street_address,
                "city": user.city,
                "state": user.state,
                "zip_code": user.zip_code,
                "country": user.country,
                "bio": user.bio,
                "status": user.status,
                "added_by": str(user.added_by),
                "created_at": user.created_at.isoformat()
            }
            for user in users
        ]
    }

# ===============================
# Get Single User Endpoint
# Retrieves a specific user by their UUID
# Validates UUID format and returns 404 if user not found
# Used for viewing individual user details
# ===============================
@router.get("/users/{user_id}")
async def get_user(
    user_id: str,
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Get a single user by ID - requires authentication"""
    
    import uuid
    try:
        user_uuid = uuid.UUID(user_id)
    except ValueError:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID format"
        )
    
    user = db.query(User).filter(User.id == user_uuid).first()
    
    if not user:
        raise HTTPException(
            status_code=http_status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    return {
        "id": str(user.id),
        "full_name": user.full_name,
        "email": user.email,
        "phone_number": user.phone_number,
        "gender": user.gender,
        "profile_picture": user.profile_picture,
        "street_address": user.street_address,
        "city": user.city,
        "state": user.state,
        "zip_code": user.zip_code,
        "country": user.country,
        "bio": user.bio,
        "status": user.status,
        "added_by": str(user.added_by),
        "created_at": user.created_at.isoformat()
    }

# ===============================
# Delete User Endpoint
# Permanently removes a user record from the database
# Also deletes associated profile picture file from filesystem
# Validates UUID format and returns 404 if user not found
# ===============================
@router.delete("/users/{user_id}")
async def delete_user(
    user_id: str,
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Delete a user by ID - requires authentication"""
    
    import uuid
    try:
        user_uuid = uuid.UUID(user_id)
    except ValueError:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID format"
        )
    
    user = db.query(User).filter(User.id == user_uuid).first()
    
    if not user:
        raise HTTPException(
            status_code=http_status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Delete profile picture file if exists
    if user.profile_picture:
        import os
        file_path = user.profile_picture.replace("/uploads/profile_pictures/", "uploads/profile_pictures/")
        if os.path.exists(file_path):
            os.remove(file_path)
    
    db.delete(user)
    db.commit()
    
    return {"message": "User deleted successfully"}

# ===============================
# Update User Endpoint
# Updates an existing user record with new data
# Supports partial updates - only provided fields are updated
# Handles profile picture file uploads and replaces old files
# Validates email uniqueness across all users except current user
# ===============================
@router.put("/users/{user_id}")
async def update_user(
    user_id: str,
    full_name: str = Form(None),
    email: str = Form(None),
    phone_number: str = Form(None),
    gender: str = Form(None),
    profile_picture: UploadFile = File(None),
    street_address: str = Form(None),
    city: str = Form(None),
    state: str = Form(None),
    zip_code: str = Form(None),
    country: str = Form(None),
    bio: str = Form(None),
    status: str = Form(None),
    current_account: Account = Depends(get_current_account),
    db: Session = Depends(get_db)
):
    """Update a user by ID - requires authentication"""
    
    import uuid
    try:
        user_uuid = uuid.UUID(user_id)
    except ValueError:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Invalid user ID format"
        )
    
    user = db.query(User).filter(User.id == user_uuid).first()
    
    if not user:
        raise HTTPException(
            status_code=http_status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Update fields if provided
    if full_name is not None:
        user.full_name = full_name
    
    if email is not None:
        # Validate email format
        import re
        if not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email):
            raise HTTPException(
                status_code=http_status.HTTP_400_BAD_REQUEST,
                detail="Invalid email format"
            )
        
        # Check if email already exists for another user
        existing_user = db.query(User).filter(User.email == email, User.id != user_uuid).first()
        if existing_user:
            raise HTTPException(
                status_code=http_status.HTTP_400_BAD_REQUEST,
                detail="Email already exists"
            )
        user.email = email
    
    if phone_number is not None:
        user.phone_number = phone_number if phone_number.strip() else None
    
    if gender is not None:
        if gender.strip() and gender.lower() not in ['male', 'female']:
            raise HTTPException(
                status_code=http_status.HTTP_400_BAD_REQUEST,
                detail="Gender must be either male or female"
            )
        user.gender = gender.lower() if gender.strip() else None
    
    if street_address is not None:
        user.street_address = street_address if street_address.strip() else None
    
    if city is not None:
        user.city = city if city.strip() else None
    
    if state is not None:
        user.state = state if state.strip() else None
    
    if zip_code is not None:
        user.zip_code = zip_code if zip_code.strip() else None
    
    if country is not None:
        user.country = country if country.strip() else None
    
    if bio is not None:
        user.bio = bio if bio.strip() else None
    
    if status is not None:
        if status.strip() and status.lower() not in ['active', 'inactive']:
            raise HTTPException(
                status_code=http_status.HTTP_400_BAD_REQUEST,
                detail="Status must be either active or inactive"
            )
        user.status = status.lower() if status.strip() else "active"
    
    # Handle profile picture update
    if profile_picture is not None:
        # Delete old profile picture if exists
        if user.profile_picture:
            import os
            old_file_path = user.profile_picture.replace("/uploads/profile_pictures/", "uploads/profile_pictures/")
            if os.path.exists(old_file_path):
                os.remove(old_file_path)
        
        # Save new profile picture
        import os
        import uuid
        
        # Create uploads directory if it doesn't exist
        upload_dir = "uploads/profile_pictures"
        os.makedirs(upload_dir, exist_ok=True)
        
        # Generate unique filename
        file_extension = os.path.splitext(profile_picture.filename)[1] if profile_picture.filename else ".jpg"
        unique_filename = f"{uuid.uuid4()}{file_extension}"
        file_path = os.path.join(upload_dir, unique_filename)
        
        # Save file
        with open(file_path, "wb") as buffer:
            content = await profile_picture.read()
            buffer.write(content)
        
        user.profile_picture = f"/uploads/profile_pictures/{unique_filename}"
    
    db.commit()
    db.refresh(user)
    
    return {
        "id": str(user.id),
        "full_name": user.full_name,
        "email": user.email,
        "phone_number": user.phone_number,
        "gender": user.gender,
        "profile_picture": user.profile_picture,
        "street_address": user.street_address,
        "city": user.city,
        "state": user.state,
        "zip_code": user.zip_code,
        "country": user.country,
        "bio": user.bio,
        "status": user.status,
        "added_by": str(user.added_by),
        "created_at": user.created_at.isoformat()
    }
