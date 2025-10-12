# Email Verification Setup Guide

## Gmail SMTP Configuration

To enable email verification in your FastAPI application, you need to configure Gmail SMTP settings.

### Step 1: Enable 2-Factor Authentication
1. Go to your Google Account settings
2. Navigate to Security → 2-Step Verification
3. Enable 2-Factor Authentication if not already enabled

### Step 2: Generate App Password
1. Go to Google Account → Security → 2-Step Verification
2. Scroll down to "App passwords"
3. Select "Mail" as the app
4. Select "Other" as the device and enter "FastAPI Admin Backend"
5. Click "Generate"
6. Copy the generated 16-character password (e.g., `abcd efgh ijkl mnop`)

### Step 3: Configure Environment Variables
Create a `.env` file in your project root with the following:

```env
# Email Configuration (Gmail SMTP)
EMAIL_ADDRESS=your-email@gmail.com
EMAIL_PASSWORD=your-16-character-app-password
FROM_NAME=Admin Backend
```

**Important Notes:**
- Use your actual Gmail address for `EMAIL_ADDRESS`
- Use the 16-character app password (not your regular Gmail password) for `EMAIL_PASSWORD`
- Remove spaces from the app password when adding to `.env`

### Step 4: Test Email Configuration
1. Start your FastAPI server
2. Try registering a new account
3. Check your email inbox for the verification email
4. Click the verification link to complete registration

## Email Verification Flow

### Registration Process:
1. User submits registration form
2. Account is created but marked as unverified
3. Verification email is sent to user's email
4. User clicks verification link in email
5. Email is marked as verified
6. User can now log in

### API Endpoints:

#### POST `/api/register`
- Creates account and sends verification email
- Returns registration status with verification requirement

#### GET `/api/verify-email?token={verification_token}`
- Verifies email using token from email
- Marks email as verified

#### POST `/api/resend-verification`
- Resends verification email for unverified accounts
- Body: `{"email": "user@example.com"}`

#### POST `/api/login`
- Requires email verification before allowing login
- Returns 403 if email not verified

## Troubleshooting

### Common Issues:

1. **"Authentication failed" error**
   - Check if 2FA is enabled on Gmail
   - Verify app password is correct (16 characters, no spaces)
   - Ensure you're using app password, not regular password

2. **"Email not sent" error**
   - Check Gmail SMTP settings
   - Verify EMAIL_ADDRESS and EMAIL_PASSWORD in .env
   - Check server logs for detailed error messages

3. **"Invalid verification token" error**
   - Token may have expired (24 hours)
   - Token may have been used already
   - Check if token is correctly copied from email

4. **"Email already verified" error**
   - User is trying to verify an already verified email
   - Check database for verification status

### Testing Email Locally:

For development, you can use:
- Gmail SMTP (as configured above)
- Mailtrap (for testing without sending real emails)
- Local SMTP server

### Production Considerations:

1. **Use dedicated email service** (SendGrid, AWS SES, etc.)
2. **Implement rate limiting** for email sending
3. **Add email templates** for different languages
4. **Monitor email delivery** and bounce rates
5. **Implement email queue** for high-volume applications

## Security Features

✅ **Token Expiration**: Verification tokens expire in 24 hours
✅ **One-time Use**: Tokens can only be used once
✅ **Secure Generation**: Uses UUID4 for token generation
✅ **Email Validation**: Validates email format before sending
✅ **Account Linking**: Links verification to specific account
✅ **Resend Protection**: Prevents spam by limiting resend attempts

## Email Template Features

✅ **HTML Email**: Professional-looking HTML template
✅ **Mobile Responsive**: Works on all devices
✅ **Security Warning**: Clear expiration notice
✅ **Branding**: Customizable logo and styling
✅ **Fallback Link**: Copy-paste link if button doesn't work
✅ **Unsubscribe Info**: Clear instructions for unwanted emails
