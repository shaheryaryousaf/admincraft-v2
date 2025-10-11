from fastapi import APIRouter, Depends, HTTPException, status as http_status, UploadFile, File, Form
from fastapi.responses import StreamingResponse
from sqlalchemy.orm import Session
from models.models import Account, User
from utils.auth_utils import get_db, get_current_account_dependency, validate_user_access
import csv
import io
from typing import List, Dict, Any
from datetime import datetime

router = APIRouter(prefix="/api", tags=["Users"])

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
    current_account: Account = Depends(get_current_account_dependency),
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
    
    # Check if email already exists in the current user's added users
    existing_user = db.query(User).filter(
        User.email == email,
        User.added_by == current_account.id
    ).first()
    if existing_user:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="Email already exists in your user list"
        )
    
    # Handle profile picture upload
    profile_picture_url = None
    if profile_picture is not None:
        # Save the file and get URL
        import os
        from datetime import datetime
        
        # Create uploads directory if it doesn't exist
        upload_dir = "uploads/profile_pictures"
        os.makedirs(upload_dir, exist_ok=True)
        
        # Generate unique filename using timestamp
        file_extension = os.path.splitext(profile_picture.filename)[1] if profile_picture.filename else ".jpg"
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
        unique_filename = f"profile_{timestamp}{file_extension}"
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
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Get all users added by the current logged-in user - requires authentication"""
    
    users = db.query(User).filter(User.added_by == current_account.id).all()
    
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
# Export Users to CSV Endpoint
# Exports all users added by the current logged-in user to CSV format
# Returns CSV file with specific user data fields for download
# ===============================
@router.get("/users/export")
async def export_users_csv(
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Export users to CSV with specific fields - requires authentication"""
    
    print(f"DEBUG: Export endpoint reached!")
    print(f"DEBUG: Export called by user: {current_account.email}")
    print(f"DEBUG: User ID: {current_account.id}")
    
    try:
        print(f"DEBUG: Starting database query...")
        # Get all users added by the current account
        users = db.query(User).filter(User.added_by == current_account.id).all()
        
        print(f"DEBUG: Database query completed")
        print(f"DEBUG: Found {len(users)} users to export")
        
        if not users:
            print(f"DEBUG: No users found, raising 404")
            raise HTTPException(
                status_code=http_status.HTTP_404_NOT_FOUND,
                detail="No users found to export"
            )
        
        print(f"DEBUG: Starting CSV generation...")
        # Create CSV content
        output = io.StringIO()
        writer = csv.writer(output)
        
        # Write header with only specified fields
        writer.writerow([
            'full_name',
            'email', 
            'phone_number',
            'gender',
            'street_address',
            'city',
            'state',
            'zip_code',
            'country',
            'bio'
        ])
        
        # Write user data with only specified fields
        for user in users:
            writer.writerow([
                user.full_name or '',
                user.email or '',
                user.phone_number or '',
                user.gender or '',
                user.street_address or '',
                user.city or '',
                user.state or '',
                user.zip_code or '',
                user.country or '',
                user.bio or ''
            ])
        
        # Prepare response
        output.seek(0)
        csv_content = output.getvalue()
        output.close()
        
        # Create filename with timestamp
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = f"users_export_{timestamp}.csv"
        
        print(f"DEBUG: CSV generation completed")
        print(f"DEBUG: Returning StreamingResponse...")
        
        # Return CSV file
        return StreamingResponse(
            io.BytesIO(csv_content.encode('utf-8')),
            media_type="text/csv",
            headers={"Content-Disposition": f"attachment; filename={filename}"}
        )
        
    except HTTPException as e:
        print(f"DEBUG: HTTPException caught: {e.status_code} - {e.detail}")
        raise
    except Exception as e:
        print(f"DEBUG: Unexpected exception caught: {type(e).__name__}: {str(e)}")
        raise HTTPException(
            status_code=http_status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error exporting users: {str(e)}"
        )

# ===============================
# Get Single User Endpoint
# Retrieves a specific user by their UUID
# Validates UUID format and returns 404 if user not found
# Used for viewing individual user details
# ===============================
@router.get("/users/{user_id}")
async def get_user(
    user_id: str,
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Get a single user by ID - requires authentication and ownership"""
    
    # Simple validation - no UUID conversion needed
    user = validate_user_access(user_id, current_account, db)
    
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
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Delete a user by ID - requires authentication and ownership"""
    
    # Simple validation - no UUID conversion needed
    user = validate_user_access(user_id, current_account, db)
    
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
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Update a user by ID - requires authentication"""
    
    # Simple validation - no UUID conversion needed
    user = validate_user_access(user_id, current_account, db)
    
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
        
        # Check if email already exists for another user added by the same account
        existing_user = db.query(User).filter(
            User.email == email, 
            User.id != user.id,
            User.added_by == current_account.id
        ).first()
        if existing_user:
            raise HTTPException(
                status_code=http_status.HTTP_400_BAD_REQUEST,
                detail="Email already exists in your user list"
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
        from datetime import datetime
        
        # Create uploads directory if it doesn't exist
        upload_dir = "uploads/profile_pictures"
        os.makedirs(upload_dir, exist_ok=True)
        
        # Generate unique filename using timestamp
        file_extension = os.path.splitext(profile_picture.filename)[1] if profile_picture.filename else ".jpg"
        timestamp = datetime.now().strftime("%Y%m%d_%H%M%S_%f")
        unique_filename = f"profile_{timestamp}{file_extension}"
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

# ===============================
# Deactivate User Endpoint
# Changes user status from active to inactive
# Validates UUID format and returns 404 if user not found
# Used for soft deletion - user remains in database but becomes inactive
# ===============================
@router.patch("/users/{user_id}/deactivate")
async def deactivate_user(
    user_id: str,
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Deactivate a user by ID - requires authentication"""
    
    # Simple validation - no UUID conversion needed
    user = validate_user_access(user_id, current_account, db)
    
    if user.status == "inactive":
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="User is already inactive"
        )
    
    # Update user status to inactive
    user.status = "inactive"
    
    db.commit()
    db.refresh(user)
    
    return {
        "id": str(user.id),
        "full_name": user.full_name,
        "email": user.email,
        "status": user.status,
        "message": "User deactivated successfully"
    }

# ===============================
# Activate User Endpoint
# Changes user status from inactive to active
# Validates UUID format and returns 404 if user not found
# Used to reactivate previously deactivated users
# ===============================
@router.patch("/users/{user_id}/activate")
async def activate_user(
    user_id: str,
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Activate a user by ID - requires authentication"""
    
    # Simple validation - no UUID conversion needed
    user = validate_user_access(user_id, current_account, db)
    
    if user.status == "active":
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="User is already active"
        )
    
    # Update user status to active
    user.status = "active"
    
    db.commit()
    db.refresh(user)
    
    return {
        "id": str(user.id),
        "full_name": user.full_name,
        "email": user.email,
        "status": user.status,
        "message": "User activated successfully"
    }

# ===============================
# CSV Import Preview Endpoint
# Validates CSV file and returns preview data for user confirmation
# Checks data format and validates required fields
# ===============================
@router.post("/users/import/preview")
async def preview_csv_import(
    csv_file: UploadFile = File(...),
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Preview CSV import data - requires authentication"""
    
    if not csv_file.filename.endswith('.csv'):
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="File must be a CSV file"
        )
    
    try:
        # Read CSV content
        content = await csv_file.read()
        csv_content = content.decode('utf-8')
        csv_reader = csv.DictReader(io.StringIO(csv_content))
        
        # Expected columns
        expected_columns = {
            'full_name', 'email', 'phone_number', 'gender', 
            'street_address', 'city', 'state', 'zip_code', 'country', 'bio'
        }
        
        # Check if all required columns are present
        csv_columns = set(csv_reader.fieldnames or [])
        missing_columns = expected_columns - csv_columns
        extra_columns = csv_columns - expected_columns
        
        if missing_columns:
            raise HTTPException(
                status_code=http_status.HTTP_400_BAD_REQUEST,
                detail=f"Missing required columns: {', '.join(missing_columns)}"
            )
        
        # Read and validate data
        rows = []
        errors = []
        
        for row_num, row in enumerate(csv_reader, start=2):  # Start at 2 because row 1 is header
            row_data = {}
            row_errors = []
            
            # Validate required fields
            if not row.get('full_name', '').strip():
                row_errors.append("Full name is required")
            if not row.get('email', '').strip():
                row_errors.append("Email is required")
            
            # Validate email format
            email = row.get('email', '').strip()
            if email:
                import re
                if not re.match(r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$', email):
                    row_errors.append("Invalid email format")
            
            # Validate gender
            gender = row.get('gender', '').strip()
            if gender and gender.lower() not in ['male', 'female', '']:
                row_errors.append("Gender must be 'male' or 'female'")
            
            # Validate field lengths
            full_name = row.get('full_name', '').strip()
            if len(full_name) > 100:
                row_errors.append("Full name must be 100 characters or less")
            
            phone_number = row.get('phone_number', '').strip()
            if len(phone_number) > 50:
                row_errors.append("Phone number must be 50 characters or less")
            
            city = row.get('city', '').strip()
            if len(city) > 100:
                row_errors.append("City must be 100 characters or less")
            
            state = row.get('state', '').strip()
            if len(state) > 100:
                row_errors.append("State must be 100 characters or less")
            
            zip_code = row.get('zip_code', '').strip()
            if len(zip_code) > 20:
                row_errors.append("Zip code must be 20 characters or less")
            
            country = row.get('country', '').strip()
            if len(country) > 100:
                row_errors.append("Country must be 100 characters or less")
            
            bio = row.get('bio', '').strip()
            if len(bio) > 1000:
                row_errors.append("Bio must be 1000 characters or less")
            
            # Check for duplicate emails in CSV
            if email:
                for existing_row in rows:
                    if existing_row.get('email', '').strip().lower() == email.lower():
                        row_errors.append("Duplicate email in CSV file")
                        break
            
            # Check for existing emails in database
            if email and not row_errors:
                existing_user = db.query(User).filter(
                    User.email == email.lower(),
                    User.added_by == current_account.id
                ).first()
                if existing_user:
                    row_errors.append("Email already exists in your user list")
            
            # Prepare row data (truncate if necessary to prevent database errors)
            row_data = {
                'row_number': row_num,
                'full_name': full_name[:100] if full_name else '',
                'email': email,
                'phone_number': phone_number[:50] if phone_number else '',
                'gender': gender.lower() if gender else None,
                'street_address': row.get('street_address', '').strip()[:255],
                'city': city[:100] if city else '',
                'state': state[:100] if state else '',
                'zip_code': zip_code[:20] if zip_code else '',
                'country': country[:100] if country else '',
                'bio': bio[:1000] if bio else '',
                'errors': row_errors
            }
            
            rows.append(row_data)
            if row_errors:
                errors.extend([f"Row {row_num}: {error}" for error in row_errors])
        
        return {
            "success": True,
            "total_rows": len(rows),
            "valid_rows": len([row for row in rows if not row['errors']]),
            "invalid_rows": len([row for row in rows if row['errors']]),
            "errors": errors,
            "data": rows,
            "extra_columns": list(extra_columns) if extra_columns else []
        }
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail=f"Error processing CSV file: {str(e)}"
        )

# ===============================
# CSV Import Confirm Endpoint
# Imports validated CSV data into the database
# Creates user records for valid rows only
# ===============================
@router.post("/users/import/confirm")
async def confirm_csv_import(
    import_data: List[Dict[str, Any]],
    current_account: Account = Depends(get_current_account_dependency),
    db: Session = Depends(get_db)
):
    """Confirm and import CSV data - requires authentication"""
    
    if not import_data:
        raise HTTPException(
            status_code=http_status.HTTP_400_BAD_REQUEST,
            detail="No data to import"
        )
    
    imported_users = []
    failed_imports = []
    
    try:
        for row_data in import_data:
            # Skip rows with errors
            if row_data.get('errors'):
                failed_imports.append({
                    'row_number': row_data.get('row_number'),
                    'email': row_data.get('email'),
                    'errors': row_data.get('errors')
                })
                continue
            
            # Create new user
            new_user = User(
                full_name=row_data['full_name'],
                email=row_data['email'],
                phone_number=row_data['phone_number'] if row_data['phone_number'] else None,
                gender=row_data['gender'] if row_data['gender'] else None,
                street_address=row_data['street_address'] if row_data['street_address'] else None,
                city=row_data['city'] if row_data['city'] else None,
                state=row_data['state'] if row_data['state'] else None,
                zip_code=row_data['zip_code'] if row_data['zip_code'] else None,
                country=row_data['country'] if row_data['country'] else None,
                bio=row_data['bio'] if row_data['bio'] else None,
                status="active",
                added_by=current_account.id
            )
            
            db.add(new_user)
            db.flush()  # Get the ID without committing
            
            imported_users.append({
                'id': str(new_user.id),
                'full_name': new_user.full_name,
                'email': new_user.email,
                'row_number': row_data.get('row_number')
            })
        
        # Commit all valid users
        db.commit()
        
        return {
            "success": True,
            "message": f"Successfully imported {len(imported_users)} users",
            "imported_count": len(imported_users),
            "failed_count": len(failed_imports),
            "imported_users": imported_users,
            "failed_imports": failed_imports
        }
        
    except Exception as e:
        db.rollback()
        raise HTTPException(
            status_code=http_status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Error importing users: {str(e)}"
        )

