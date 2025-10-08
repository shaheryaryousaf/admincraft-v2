"""
Email utilities for sending verification emails
"""
import smtplib
import ssl
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from datetime import datetime, timedelta
import uuid
import os
from typing import Optional
from dotenv import load_dotenv

# ===============================
# Environment Variables Loader
# Loads email configuration from .env file
# Ensures SMTP credentials are available securely
# ===============================
load_dotenv()

# ===============================
# Email Configuration Constants
# Gmail SMTP settings for sending verification emails
# Configurable through environment variables
# ===============================
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 587
EMAIL_ADDRESS = os.getenv("EMAIL_ADDRESS")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")  # App password for Gmail
FROM_NAME = os.getenv("FROM_NAME", "Admin Backend")

# ===============================
# Email Verification Token Generator
# Creates secure verification tokens with expiration
# Uses UUID4 for maximum security and uniqueness
# ===============================
def generate_verification_token() -> str:
    """Generate a secure verification token"""
    return str(uuid.uuid4())

# ===============================
# Verification Token Expiration Calculator
# Sets token expiration time (24 hours by default)
# Ensures tokens expire for security purposes
# ===============================
def get_token_expiration(hours: int = 24) -> datetime:
    """Get token expiration datetime"""
    from datetime import timezone
    return datetime.now(timezone.utc) + timedelta(hours=hours)

# ===============================
# Email Verification Template Creator
# Creates HTML email template for verification
# Includes verification link and user-friendly design
# ===============================
def create_verification_email_template(email: str, verification_token: str, base_url: str = "http://localhost:8000") -> str:
    """Create HTML email template for verification"""
    
    verification_link = f"{base_url}/api/verify-email?token={verification_token}"
    
    html_template = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Email Verification</title>
        <style>
            body {{
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f4f4f4;
            }}
            .container {{
                background-color: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }}
            .header {{
                text-align: center;
                margin-bottom: 30px;
            }}
            .logo {{
                font-size: 24px;
                font-weight: bold;
                color: #2c3e50;
            }}
            .verification-button {{
                display: inline-block;
                background-color: #3498db;
                color: white;
                padding: 15px 30px;
                text-decoration: none;
                border-radius: 5px;
                margin: 20px 0;
                font-weight: bold;
            }}
            .verification-button:hover {{
                background-color: #2980b9;
            }}
            .footer {{
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #eee;
                font-size: 12px;
                color: #666;
                text-align: center;
            }}
            .warning {{
                background-color: #fff3cd;
                border: 1px solid #ffeaa7;
                color: #856404;
                padding: 15px;
                border-radius: 5px;
                margin: 20px 0;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">Admin Backend</div>
            </div>
            
            <h2>Welcome! Please verify your email address</h2>
            
            <p>Thank you for registering with our platform. To complete your registration, please verify your email address by clicking the button below:</p>
            
            <div style="text-align: center;">
                <a href="{verification_link}" class="verification-button">Verify Email Address</a>
            </div>
            
            <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
            <p style="word-break: break-all; background-color: #f8f9fa; padding: 10px; border-radius: 5px;">
                {verification_link}
            </p>
            
            <div class="warning">
                <strong>Important:</strong> This verification link will expire in 24 hours for security reasons. If you don't verify your email within this time, you'll need to register again.
            </div>
            
            <p>If you didn't create an account with us, please ignore this email.</p>
            
            <div class="footer">
                <p>This email was sent to {email}</p>
                <p>© 2024 Admin Backend. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    return html_template

# ===============================
# Email Sender Function
# Sends verification emails using Gmail SMTP
# Handles authentication and error management
# ===============================
def send_verification_email(email: str, verification_token: str, base_url: str = "http://localhost:8000") -> bool:
    """Send verification email to user"""
    
    if not EMAIL_ADDRESS or not EMAIL_PASSWORD:
        print("Error: Email credentials not configured")
        return False
    
    try:
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = "Verify Your Email Address - Admin Backend"
        msg['From'] = f"{FROM_NAME} <{EMAIL_ADDRESS}>"
        msg['To'] = email
        
        # Create HTML content
        html_content = create_verification_email_template(email, verification_token, base_url)
        html_part = MIMEText(html_content, 'html')
        msg.attach(html_part)
        
        # Create SMTP session
        context = ssl.create_default_context()
        
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls(context=context)
            server.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
            
            # Send email
            text = msg.as_string()
            server.sendmail(EMAIL_ADDRESS, email, text)
            
        print(f"Verification email sent successfully to {email}")
        return True
        
    except Exception as e:
        print(f"Error sending verification email to {email}: {str(e)}")
        return False

# ===============================
# Email Verification Status Checker
# Checks if email verification token is valid and not expired
# Used by verification endpoint to validate tokens
# ===============================
def is_verification_token_valid(token: str, db) -> tuple[bool, Optional[str], Optional[str]]:
    """Check if verification token is valid and not expired"""
    from models.models import EmailVerification
    
    verification = db.query(EmailVerification).filter(
        EmailVerification.verification_token == token
    ).first()
    
    if not verification:
        return False, None, "Invalid verification token"
    
    if verification.verified:
        return False, verification.email, "Email already verified"
    
    from datetime import timezone
    if datetime.now(timezone.utc) > verification.expires_at:
        return False, verification.email, "Verification token expired"
    
    return True, verification.email, None

# ===============================
# Email Verification Completion Handler
# Marks email as verified and links to account if provided
# Updates verification status in database
# ===============================
def complete_email_verification(token: str, account_id: str = None, db=None) -> tuple[bool, str]:
    """Complete email verification process"""
    from models.models import EmailVerification
    
    verification = db.query(EmailVerification).filter(
        EmailVerification.verification_token == token
    ).first()
    
    if not verification:
        return False, "Invalid verification token"
    
    if verification.verified:
        return False, "Email already verified"
    
    from datetime import timezone
    if datetime.now(timezone.utc) > verification.expires_at:
        return False, "Verification token expired"
    
    # Mark as verified
    verification.verified = True
    if account_id:
        verification.account_id = account_id
    
    db.commit()
    
    return True, "Email verified successfully"

# ===============================
# Password Reset Email Template Creator
# Creates HTML email template for password reset
# Includes reset link and security warnings
# ===============================
def create_password_reset_email_template(email: str, reset_token: str, base_url: str = "http://localhost:8000") -> str:
    """Create HTML email template for password reset"""
    
    reset_link = f"{base_url}/api/reset-password?token={reset_token}"
    
    html_template = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Password Reset</title>
        <style>
            body {{
                font-family: Arial, sans-serif;
                line-height: 1.6;
                color: #333;
                max-width: 600px;
                margin: 0 auto;
                padding: 20px;
                background-color: #f4f4f4;
            }}
            .container {{
                background-color: white;
                padding: 30px;
                border-radius: 10px;
                box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }}
            .header {{
                text-align: center;
                margin-bottom: 30px;
            }}
            .logo {{
                font-size: 24px;
                font-weight: bold;
                color: #2c3e50;
            }}
            .reset-button {{
                display: inline-block;
                background-color: #e74c3c;
                color: white;
                padding: 15px 30px;
                text-decoration: none;
                border-radius: 5px;
                margin: 20px 0;
                font-weight: bold;
            }}
            .reset-button:hover {{
                background-color: #c0392b;
            }}
            .footer {{
                margin-top: 30px;
                padding-top: 20px;
                border-top: 1px solid #eee;
                font-size: 12px;
                color: #666;
                text-align: center;
            }}
            .warning {{
                background-color: #fff3cd;
                border: 1px solid #ffeaa7;
                color: #856404;
                padding: 15px;
                border-radius: 5px;
                margin: 20px 0;
            }}
            .security-notice {{
                background-color: #f8d7da;
                border: 1px solid #f5c6cb;
                color: #721c24;
                padding: 15px;
                border-radius: 5px;
                margin: 20px 0;
            }}
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <div class="logo">Admin Backend</div>
            </div>
            
            <h2>Password Reset Request</h2>
            
            <p>We received a request to reset your password for your account. If you made this request, click the button below to reset your password:</p>
            
            <div style="text-align: center;">
                <a href="{reset_link}" class="reset-button">Reset Password</a>
            </div>
            
            <p>If the button doesn't work, you can copy and paste this link into your browser:</p>
            <p style="word-break: break-all; background-color: #f8f9fa; padding: 10px; border-radius: 5px;">
                {reset_link}
            </p>
            
            <div class="warning">
                <strong>Important:</strong> This password reset link will expire in 1 hour for security reasons. If you don't reset your password within this time, you'll need to request a new reset link.
            </div>
            
            <div class="security-notice">
                <strong>Security Notice:</strong> If you didn't request a password reset, please ignore this email. Your password will remain unchanged. For security, we recommend changing your password if you suspect unauthorized access to your account.
            </div>
            
            <p>If you continue to have problems, please contact our support team.</p>
            
            <div class="footer">
                <p>This email was sent to {email}</p>
                <p>© 2024 Admin Backend. All rights reserved.</p>
            </div>
        </div>
    </body>
    </html>
    """
    
    return html_template

# ===============================
# Password Reset Email Sender Function
# Sends password reset emails using Gmail SMTP
# Handles authentication and error management
# ===============================
def send_password_reset_email(email: str, reset_token: str, base_url: str = "http://localhost:8000") -> bool:
    """Send password reset email to user"""
    
    if not EMAIL_ADDRESS or not EMAIL_PASSWORD:
        print("Error: Email credentials not configured")
        return False
    
    try:
        # Create message
        msg = MIMEMultipart('alternative')
        msg['Subject'] = "Reset Your Password - Admin Backend"
        msg['From'] = f"{FROM_NAME} <{EMAIL_ADDRESS}>"
        msg['To'] = email
        
        # Create HTML content
        html_content = create_password_reset_email_template(email, reset_token, base_url)
        html_part = MIMEText(html_content, 'html')
        msg.attach(html_part)
        
        # Create SMTP session
        context = ssl.create_default_context()
        
        with smtplib.SMTP(SMTP_SERVER, SMTP_PORT) as server:
            server.starttls(context=context)
            server.login(EMAIL_ADDRESS, EMAIL_PASSWORD)
            
            # Send email
            text = msg.as_string()
            server.sendmail(EMAIL_ADDRESS, email, text)
            
        print(f"Password reset email sent successfully to {email}")
        return True
        
    except Exception as e:
        print(f"Error sending password reset email to {email}: {str(e)}")
        return False

# ===============================
# Password Reset Token Validator
# Checks if password reset token is valid and not expired
# Used by reset confirmation endpoint to validate tokens
# ===============================
def is_password_reset_token_valid(token: str, db) -> tuple[bool, Optional[str], Optional[str]]:
    """Check if password reset token is valid and not expired"""
    from models.models import PasswordReset
    
    reset_request = db.query(PasswordReset).filter(
        PasswordReset.reset_token == token
    ).first()
    
    if not reset_request:
        return False, None, "Invalid reset token"
    
    if reset_request.used:
        return False, reset_request.email, "Reset token already used"
    
    from datetime import timezone
    if datetime.now(timezone.utc) > reset_request.expires_at:
        return False, reset_request.email, "Reset token expired"
    
    return True, reset_request.email, None

# ===============================
# Password Reset Completion Handler
# Marks reset token as used and updates user password
# Completes the password reset process
# ===============================
def complete_password_reset(token: str, new_password: str, db=None) -> tuple[bool, str]:
    """Complete password reset process"""
    from models.models import PasswordReset, Account
    from utils.auth_utils import hash_password
    
    reset_request = db.query(PasswordReset).filter(
        PasswordReset.reset_token == token
    ).first()
    
    if not reset_request:
        return False, "Invalid reset token"
    
    if reset_request.used:
        return False, "Reset token already used"
    
    from datetime import timezone
    if datetime.now(timezone.utc) > reset_request.expires_at:
        return False, "Reset token expired"
    
    # Find the account
    account = db.query(Account).filter(Account.email == reset_request.email).first()
    if not account:
        return False, "Account not found"
    
    # Update password
    account.password = hash_password(new_password)
    
    # Mark reset token as used
    reset_request.used = True
    
    db.commit()
    
    return True, "Password reset successfully"
