# Password Reset System Guide

## Overview

The password reset system allows users to securely reset their passwords when they forget them. The system uses email verification to ensure only the account owner can reset the password.

## Password Reset Flow

### 1. Password Reset Request
```
User forgets password → Requests reset → Receives email → Clicks link → Sets new password
```

### 2. Security Features
- ✅ **1-hour token expiration** - Reset links expire quickly for security
- ✅ **One-time use tokens** - Each token can only be used once
- ✅ **Email verification required** - Only verified emails can request resets
- ✅ **Secure token generation** - Uses UUID4 for maximum security
- ✅ **Password validation** - New passwords must meet security requirements

## API Endpoints

### POST `/api/forgot-password`
**Request Password Reset**

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset link sent to your email. Please check your inbox.",
  "email": "user@example.com"
}
```

**Security Notes:**
- Returns same response whether email exists or not (prevents email enumeration)
- Only works for verified email addresses
- Deletes old unused reset tokens for the email

### POST `/api/reset-password`
**Confirm Password Reset**

**Request Body:**
```json
{
  "token": "reset-token-from-email",
  "new_password": "NewSecurePassword123!",
  "confirm_new_password": "NewSecurePassword123!"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Password reset successfully! You can now log in with your new password.",
  "email": "user@example.com"
}
```

## Database Schema

### PasswordReset Table
```sql
CREATE TABLE password_resets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(100) NOT NULL,
    reset_token VARCHAR(255) UNIQUE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    used BOOLEAN DEFAULT FALSE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    account_id UUID REFERENCES account(id)
);
```

## Email Template Features

### Password Reset Email Includes:
- ✅ **Professional HTML design** - Branded email template
- ✅ **Clear call-to-action** - Prominent reset button
- ✅ **Security warnings** - Clear expiration notice
- ✅ **Fallback link** - Copy-paste link if button doesn't work
- ✅ **Security notice** - Instructions for unauthorized requests
- ✅ **Mobile responsive** - Works on all devices

### Email Content:
- **Subject:** "Reset Your Password - Admin Backend"
- **Expiration:** 1 hour
- **Security notice:** Clear instructions about unauthorized requests
- **Branding:** Consistent with verification emails

## Security Considerations

### 1. Token Security
- **UUID4 generation** - Cryptographically secure random tokens
- **Short expiration** - 1-hour limit reduces attack window
- **One-time use** - Tokens become invalid after use
- **Unique tokens** - Each reset request gets a new token

### 2. Email Security
- **Verified emails only** - Prevents reset requests for unverified accounts
- **No email enumeration** - Same response for existing/non-existing emails
- **Rate limiting ready** - Can be easily extended with rate limiting

### 3. Password Security
- **Same validation** - New passwords must meet same requirements as registration
- **Common password rejection** - Prevents weak passwords
- **Secure hashing** - Uses bcrypt for password storage

## Testing the Password Reset Flow

### Step 1: Request Password Reset
```bash
curl -X POST "http://localhost:8000/api/forgot-password" \
  -H "Content-Type: application/json" \
  -d '{"email": "user@example.com"}'
```

### Step 2: Check Email
- Look for password reset email in inbox
- Note the reset token from the email link

### Step 3: Reset Password
```bash
curl -X POST "http://localhost:8000/api/reset-password" \
  -H "Content-Type: application/json" \
  -d '{
    "token": "your-reset-token-here",
    "new_password": "NewSecurePassword123!",
    "confirm_new_password": "NewSecurePassword123!"
  }'
```

### Step 4: Test Login
```bash
curl -X POST "http://localhost:8000/api/login" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "NewSecurePassword123!"
  }'
```

## Error Handling

### Common Error Scenarios:

1. **"Please verify your email address before requesting a password reset"**
   - User must verify email before resetting password
   - Use email verification endpoint first

2. **"Invalid reset token"**
   - Token doesn't exist or is malformed
   - Request a new reset link

3. **"Reset token already used"**
   - Token was already used to reset password
   - Request a new reset link

4. **"Reset token expired"**
   - Token expired (1 hour limit)
   - Request a new reset link

5. **"Password is too common"**
   - New password doesn't meet security requirements
   - Choose a stronger password

## Frontend Integration

### Password Reset Request Form
```html
<form id="forgot-password-form">
  <input type="email" id="email" placeholder="Enter your email" required>
  <button type="submit">Send Reset Link</button>
</form>
```

### Password Reset Confirmation Form
```html
<form id="reset-password-form">
  <input type="hidden" id="token" value="token-from-url">
  <input type="password" id="new-password" placeholder="New Password" required>
  <input type="password" id="confirm-password" placeholder="Confirm Password" required>
  <button type="submit">Reset Password</button>
</form>
```

### JavaScript Example
```javascript
// Request password reset
async function requestPasswordReset(email) {
  const response = await fetch('/api/forgot-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });
  return await response.json();
}

// Confirm password reset
async function confirmPasswordReset(token, newPassword, confirmPassword) {
  const response = await fetch('/api/reset-password', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, new_password: newPassword, confirm_new_password: confirmPassword })
  });
  return await response.json();
}
```

## Production Considerations

### 1. Rate Limiting
- Implement rate limiting for reset requests
- Prevent abuse and spam
- Consider IP-based and email-based limits

### 2. Email Service
- Use dedicated email service (SendGrid, AWS SES)
- Monitor delivery rates and bounces
- Implement email queue for high volume

### 3. Monitoring
- Log password reset attempts
- Monitor for suspicious activity
- Track success/failure rates

### 4. Security Enhancements
- Add CAPTCHA for reset requests
- Implement account lockout after multiple failed attempts
- Add IP whitelisting for admin accounts

## Troubleshooting

### Email Not Received
1. Check spam/junk folder
2. Verify email configuration in `.env`
3. Check server logs for SMTP errors
4. Test with different email providers

### Token Issues
1. Ensure token is copied correctly from email
2. Check if token has expired (1 hour limit)
3. Verify token hasn't been used already
4. Request new reset link if needed

### Password Validation Errors
1. Ensure password meets all requirements
2. Check for common password patterns
3. Verify password confirmation matches
4. Use password strength checker

## Security Best Practices

✅ **Always use HTTPS** in production
✅ **Implement rate limiting** for reset requests
✅ **Monitor for suspicious activity**
✅ **Use strong password requirements**
✅ **Educate users about security**
✅ **Regular security audits**
✅ **Keep dependencies updated**
✅ **Use environment variables** for sensitive data

The password reset system is now fully integrated with your authentication system and provides enterprise-grade security for password recovery! 🚀
