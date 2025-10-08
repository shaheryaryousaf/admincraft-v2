"""
Password validation utilities for enhanced security
"""
import re
from typing import Dict, List, Tuple

# ===============================
# Password Strength Calculator
# Calculates comprehensive password strength score and feedback
# Provides detailed analysis for password improvement suggestions
# ===============================
def calculate_password_strength(password: str) -> Dict[str, any]:
    """
    Calculate password strength score and provide detailed feedback
    
    Returns:
        Dict containing score (0-100), strength level, and feedback
    """
    score = 0
    feedback = []
    
    # Length scoring
    if len(password) >= 8:
        score += 10
    if len(password) >= 12:
        score += 10
    if len(password) >= 16:
        score += 10
    
    # Character variety scoring
    if re.search(r'[a-z]', password):
        score += 10
    if re.search(r'[A-Z]', password):
        score += 10
    if re.search(r'[0-9]', password):
        score += 10
    if re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        score += 15
    
    # Bonus for length
    if len(password) > 20:
        score += 10
    
    # Penalties
    if re.search(r'(.)\1{2,}', password):  # Consecutive identical chars
        score -= 15
        feedback.append("Avoid consecutive identical characters")
    
    if re.search(r'(012|123|234|345|456|567|678|789|890)', password):
        score -= 10
        feedback.append("Avoid sequential numbers")
    
    # Common patterns penalty
    if re.search(r'(qwerty|asdf|zxcv)', password.lower()):
        score -= 20
        feedback.append("Avoid common keyboard patterns")
    
    # Determine strength level
    if score >= 80:
        strength = "Very Strong"
    elif score >= 60:
        strength = "Strong"
    elif score >= 40:
        strength = "Medium"
    elif score >= 20:
        strength = "Weak"
    else:
        strength = "Very Weak"
    
    return {
        "score": max(0, min(100, score)),
        "strength": strength,
        "feedback": feedback
    }

# ===============================
# Common Password Checker
# Validates against list of commonly used weak passwords
# Prevents users from using easily guessable passwords
# ===============================
def check_common_passwords(password: str) -> bool:
    """
    Check if password is in common weak passwords list
    
    Returns:
        True if password is common/weak, False otherwise
    """
    common_passwords = {
        'password', '123456', '123456789', 'qwerty', 'abc123',
        'password123', 'admin', 'letmein', 'welcome', 'monkey',
        '1234567890', 'password1', '123123', 'dragon', 'master',
        'iloveyou', 'sunshine', 'princess', 'football', 'baseball',
        'superman', 'batman', 'starwars', 'pokemon', 'harrypotter'
    }
    
    return password.lower() in common_passwords

# ===============================
# Password Complexity Validator
# Comprehensive password validation with detailed error reporting
# Ensures passwords meet all security requirements
# ===============================
def validate_password_complexity(password: str) -> Tuple[bool, List[str]]:
    """
    Comprehensive password validation
    
    Returns:
        Tuple of (is_valid, list_of_errors)
    """
    errors = []
    
    # Length checks
    if len(password) < 8:
        errors.append("Password must be at least 8 characters long")
    if len(password) > 128:
        errors.append("Password must be less than 128 characters long")
    
    # Character requirements
    if not re.search(r'[a-z]', password):
        errors.append("Password must contain at least one lowercase letter")
    if not re.search(r'[A-Z]', password):
        errors.append("Password must contain at least one uppercase letter")
    if not re.search(r'[0-9]', password):
        errors.append("Password must contain at least one digit")
    if not re.search(r'[!@#$%^&*(),.?":{}|<>]', password):
        errors.append("Password must contain at least one special character")
    
    # Pattern checks
    if re.search(r'(.)\1{2,}', password):
        errors.append("Password cannot contain more than 2 consecutive identical characters")
    
    if re.search(r'(012|123|234|345|456|567|678|789|890)', password):
        errors.append("Password cannot contain sequential numbers")
    
    # Common password check
    if check_common_passwords(password):
        errors.append("Password is too common. Please choose a stronger password.")
    
    return len(errors) == 0, errors

# ===============================
# Password Requirements Getter
# Returns password requirements for frontend validation display
# Helps users understand password complexity requirements
# ===============================
def get_password_requirements() -> Dict[str, str]:
    """
    Get password requirements for frontend display
    
    Returns:
        Dict of requirements for UI display
    """
    return {
        "min_length": "At least 8 characters",
        "max_length": "Less than 128 characters", 
        "lowercase": "At least one lowercase letter",
        "uppercase": "At least one uppercase letter",
        "digit": "At least one digit",
        "special": "At least one special character (!@#$%^&*(),.?\":{}|<>)",
        "no_consecutive": "No more than 2 consecutive identical characters",
        "no_sequential": "No sequential numbers (123, 456, etc.)",
        "not_common": "Not a common password"
    }
