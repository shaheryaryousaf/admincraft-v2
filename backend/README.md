# 🚀 FastAPI Admin Backend Boilerplate

A comprehensive, production-ready FastAPI boilerplate with authentication, email verification, password reset, and full CRUD operations. Perfect for building admin panels, dashboards, and backend APIs.

## ✨ Features

### 🔐 **Authentication System**
- **JWT-based authentication** with HTTPBearer
- **User registration** with email validation
- **Email verification** system (24-hour tokens)
- **Password reset** functionality (1-hour tokens)
- **Password strength validation** with requirements
- **Secure password hashing** using bcrypt
- **Login with email verification check**
- **Resend verification email** functionality

### 👤 **User Management**
- **Complete CRUD operations** for users table
- **File upload support** for profile pictures
- **Multipart form handling** in Swagger UI
- **Comprehensive user fields** (address, bio, status, etc.)
- **Authentication-protected endpoints**
- **Input validation** and error handling

### 📧 **Email System**
- **Gmail SMTP integration**
- **HTML email templates** for verification/reset
- **Token-based security** with expiration
- **Email verification flow** complete
- **Password reset flow** complete
- **Comprehensive setup guides**

### 🛡️ **Security Features**
- **CORS middleware** configured
- **Environment variable management**
- **Secure token generation** (UUID4)
- **Password complexity validation**
- **Email enumeration protection**
- **One-time use tokens**

### 📚 **API Documentation**
- **Enhanced OpenAPI documentation**
- **Comprehensive Swagger UI**
- **Detailed endpoint descriptions**
- **Contact and license information**
- **Proper response models**
- **Interactive API testing**

### 🔧 **Code Quality**
- **Modular architecture** (APIs, models, schemas, utils)
- **Comprehensive comments** throughout codebase
- **Proper error handling** with HTTPException
- **Type hints** and Pydantic validation
- **Clean separation of concerns**
- **Professional code organization**

## 🏗️ **Project Structure**

```
admin-backend/
├── apis/                    # API route handlers
│   ├── auth.py             # Authentication endpoints
│   ├── general.py          # General utility endpoints
│   └── users.py            # User management endpoints
├── models/                 # Database models
│   └── models.py           # SQLAlchemy models
├── schemas/                 # Pydantic schemas
│   └── schemas.py          # Request/response models
├── utils/                   # Utility functions
│   ├── auth_utils.py       # Authentication utilities
│   ├── email_utils.py      # Email sending utilities
│   └── password_utils.py   # Password validation utilities
├── uploads/                 # File uploads directory
│   └── profile_pictures/    # Profile picture storage
├── main.py                 # FastAPI application entry point
├── db_config.py            # Database configuration
├── db_connection.py        # Database connection handling
├── requirements.txt        # Python dependencies
├── .env                    # Environment variables (create from template)
├── .gitignore              # Git ignore rules
├── EMAIL_SETUP_GUIDE.md    # Email configuration guide
└── PASSWORD_RESET_GUIDE.md # Password reset documentation
```

## 🚀 **Quick Start**

### **Prerequisites**
- Python 3.8+
- PostgreSQL database
- Gmail account (for email functionality)

### **1. Clone the Repository**
```bash
git clone https://github.com/yourusername/admin-backend.git
cd admin-backend
```

### **2. Create Virtual Environment**
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### **3. Install Dependencies**
```bash
pip install -r requirements.txt
```

### **4. Environment Configuration**
```bash
# Copy the environment template
cp env_template.txt .env

# Edit .env file with your configuration
nano .env
```

**Required Environment Variables:**
```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/database_name

# JWT Configuration
SECRET_KEY=your-super-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Email Configuration (Gmail SMTP)
EMAIL_ADDRESS=your-email@gmail.com
EMAIL_PASSWORD=your-16-character-app-password
FROM_NAME=Admin Backend
```

### **5. Database Setup**
```bash
# Create PostgreSQL database
createdb your_database_name

# The application will automatically create tables on startup
```

### **6. Email Setup (Optional but Recommended)**
Follow the detailed guide in [EMAIL_SETUP_GUIDE.md](EMAIL_SETUP_GUIDE.md) to configure Gmail SMTP.

### **7. Run the Application**
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### **8. Access the Application**
- **API Documentation:** http://localhost:8000/docs
- **Alternative Docs:** http://localhost:8000/redoc
- **Health Check:** http://localhost:8000/health

## 📋 **API Endpoints**

### **Authentication Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | Register new user account |
| POST | `/api/login` | User login |
| GET | `/api/verify-email` | Verify email address |
| POST | `/api/resend-verification` | Resend verification email |
| POST | `/api/forgot-password` | Request password reset |
| POST | `/api/reset-password` | Reset password with token |
| PUT | `/api/profile` | Update user profile |
| GET | `/api/profile` | Get user profile |

### **User Management Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/users` | Create new user (multipart form) |
| GET | `/api/users` | Get all users |
| GET | `/api/users/{user_id}` | Get single user |
| PUT | `/api/users/{user_id}` | Update user |
| DELETE | `/api/users/{user_id}` | Delete user |

### **General Endpoints**
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Root endpoint |
| GET | `/health` | Health check with system status |

## 🔧 **Configuration**

### **Database Models**
- **Account**: User authentication data
- **Profile**: User profile information
- **User**: Extended user data with address, bio, etc.
- **EmailVerification**: Email verification tokens
- **PasswordReset**: Password reset tokens

### **Security Features**
- JWT tokens with configurable expiration
- Password hashing with bcrypt
- Email verification required for login
- Secure token generation with UUID4
- CORS middleware for frontend integration

### **File Uploads**
- Profile pictures stored in `uploads/profile_pictures/`
- Automatic file naming with UUIDs
- Image validation and processing
- Static file serving at `/uploads/`

## 📧 **Email System**

The application includes a complete email system for:
- **Email verification** during registration
- **Password reset** functionality
- **HTML email templates** with professional styling
- **Gmail SMTP integration** with app passwords

See [EMAIL_SETUP_GUIDE.md](EMAIL_SETUP_GUIDE.md) for detailed setup instructions.

## 🛡️ **Security Considerations**

- **Environment Variables**: Never commit `.env` files
- **Secret Keys**: Use strong, unique secret keys
- **Database**: Use strong database passwords
- **Email**: Use Gmail app passwords, not regular passwords
- **CORS**: Configure allowed origins for production
- **HTTPS**: Use HTTPS in production environments

## 🧪 **Testing**

Test the API endpoints using:
- **Swagger UI**: http://localhost:8000/docs
- **Postman**: Import the OpenAPI schema
- **curl**: Command-line testing
- **Frontend Integration**: Connect your frontend application

## 🚀 **Deployment**

### **Production Considerations**
1. **Environment Variables**: Set production values
2. **Database**: Use production PostgreSQL instance
3. **HTTPS**: Enable SSL/TLS certificates
4. **CORS**: Configure allowed origins
5. **Logging**: Implement proper logging system
6. **Monitoring**: Set up health check monitoring
7. **Backup**: Regular database backups

### **Docker Deployment** (Optional)
```dockerfile
FROM python:3.11-slim

WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .
EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 🤝 **Contributing**

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 **License**

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 **Author**

**Shaheryar Yousaf**
- Email: shaheryaryousaf1996@gmail.com
- GitHub: [@shaheryaryousaf](https://github.com/shaheryaryousaf)

## 🙏 **Acknowledgments**

- [FastAPI](https://fastapi.tiangolo.com/) - Modern, fast web framework
- [SQLAlchemy](https://www.sqlalchemy.org/) - Python SQL toolkit
- [Pydantic](https://pydantic-docs.helpmanual.io/) - Data validation
- [PostgreSQL](https://www.postgresql.org/) - Database system

**Perfect for building admin panels, dashboards, and backend APIs!** 🚀

---

⭐ **Star this repository if you find it helpful!**
