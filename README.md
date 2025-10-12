# 🚀 AdminCraft

> A modern, full-stack admin dashboard boilerplate with authentication, user management, and comprehensive CRUD operations built with Next.js 15, FastAPI, and PostgreSQL.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-15+-black.svg)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)](https://fastapi.tiangolo.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue.svg)](https://www.typescriptlang.org/)

## 💼 Contact the Developer

**Need custom development or have questions about this project?**

- **Email**: [shaheryaryousaf1996@gmail.com](mailto:shaheryaryousaf1996@gmail.com)
- **LinkedIn**: [Contact on LinkedIn](https://www.linkedin.com/in/shaheryar-yousaf/)
- **Upwork**: [Contact on Upwork](https://www.upwork.com/freelancers/shaheryaryousaf5)

**Available for:**
- Custom feature development
- Bug fixes and improvements
- Code reviews and optimization
- Deployment assistance
- Training and consultation

---

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Prerequisites](#-prerequisites)
- [Project Structure](#-project-structure)
- [Installation & Setup](#-installation--setup)
- [Backend Setup](#-backend-setup)
- [Frontend Setup](#-frontend-setup)
- [Database Setup](#-database-setup)
- [Environment Configuration](#-environment-configuration)
- [Running the Application](#-running-the-application)
- [API Documentation](#-api-documentation)
- [Authentication Flow](#-authentication-flow)
- [File Upload Setup](#-file-upload-setup)
- [Email Configuration](#-email-configuration)
- [Deployment](#-deployment)
- [Troubleshooting](#-troubleshooting)
- [Additional Documentation](#-additional-documentation)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication & Security
- **JWT-based authentication** with secure token management
- **Email verification system** for account activation
- **Password reset functionality** with secure token validation
- **Password strength validation** with comprehensive requirements
- **Secure session management** with automatic token refresh
- **Role-based access control** (ready for implementation)

### 🎨 Frontend (Next.js 15)
- **Modern React 19** with TypeScript for type safety
- **Responsive admin dashboard** with mobile-first design
- **User management interface** with CRUD operations
- **Profile management** with image upload support
- **Settings configuration** with real-time updates
- **Beautiful UI** with Tailwind CSS v4
- **Component library** with shadcn/ui components
- **Dark/Light mode** support (ready for implementation)
- **Toast notifications** for user feedback
- **Form validation** with real-time feedback

### ⚡ Backend (FastAPI)
- **High-performance Python API** with async support
- **Automatic API documentation** with Swagger UI
- **Database migrations** with Alembic
- **Comprehensive CRUD operations** for all entities
- **File upload handling** with image processing
- **Email service integration** with SMTP support
- **Comprehensive error handling** with detailed responses
- **Input validation** with Pydantic schemas
- **CORS configuration** for cross-origin requests

### 🗄️ Database & ORM
- **PostgreSQL database** support with connection pooling
- **SQLAlchemy ORM** for database operations
- **Database migrations** with version control
- **Query optimization** with proper indexing
- **Data validation** at database level

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript 5.0+
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui + Radix UI
- **State Management**: React Context + useState
- **HTTP Client**: Fetch API with custom error handling
- **Icons**: Lucide React
- **Notifications**: React Hot Toast

### Backend
- **Framework**: FastAPI 0.104+
- **Language**: Python 3.11+
- **Database**: PostgreSQL 12+
- **ORM**: SQLAlchemy 2.0+
- **Migrations**: Alembic
- **Authentication**: JWT + bcrypt
- **Email**: SMTP integration
- **Validation**: Pydantic v2
- **Server**: Uvicorn
- **File Processing**: Pillow (PIL)

### Development Tools
- **Package Manager**: npm/yarn (Frontend), pip (Backend)
- **Environment**: python-dotenv
- **Code Quality**: ESLint, Prettier
- **Version Control**: Git

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ and npm/yarn
- **Python** 3.11+
- **PostgreSQL** 12+
- **Git**
- **Code Editor** (VS Code recommended)

### System Requirements
- **RAM**: Minimum 4GB, Recommended 8GB+
- **Storage**: At least 2GB free space
- **OS**: Windows 10+, macOS 10.15+, or Linux

## 📁 Project Structure

```
admincraft/
├── backend/                    # FastAPI backend application
│   ├── apis/                   # API route handlers
│   │   ├── __init__.py         # Package initialization
│   │   ├── auth.py             # Authentication endpoints
│   │   ├── users.py            # User management endpoints
│   │   └── general.py          # General utility endpoints
│   ├── models/                 # Database models
│   │   ├── __init__.py         # Package initialization
│   │   └── models.py           # SQLAlchemy models
│   ├── schemas/                # Pydantic schemas
│   │   ├── __init__.py         # Package initialization
│   │   └── schemas.py          # Request/response schemas
│   ├── utils/                  # Utility functions
│   │   ├── __init__.py         # Package initialization
│   │   ├── auth_utils.py       # Authentication utilities
│   │   ├── email_utils.py      # Email service utilities
│   │   └── password_utils.py   # Password validation utilities
│   ├── uploads/                # File upload directory
│   │   └── profile_pictures/   # User profile picture uploads
│   ├── venv/                   # Python virtual environment
│   ├── main.py                 # FastAPI application entry point
│   ├── db_config.py            # Database configuration
│   ├── db_connection.py        # Database connection setup
│   ├── requirements.txt        # Python dependencies
│   ├── env_template.txt        # Environment variables template
│   ├── EMAIL_SETUP_GUIDE.md    # Email configuration guide
│   └── PASSWORD_RESET_GUIDE.md # Password reset setup guide
├── frontend/                   # Next.js frontend application
│   ├── src/
│   │   ├── app/               # Next.js App Router pages
│   │   │   ├── dashboard/     # Admin dashboard pages
│   │   │   │   ├── page.tsx   # Dashboard home
│   │   │   │   ├── users/     # User management
│   │   │   │   │   ├── page.tsx           # Users list
│   │   │   │   │   ├── add/page.tsx       # Add user
│   │   │   │   │   ├── import/page.tsx    # Import users
│   │   │   │   │   └── [id]/              # User details/edit
│   │   │   │   ├── profile/page.tsx       # User profile
│   │   │   │   ├── settings/page.tsx      # Settings
│   │   │   │   └── change-password/page.tsx # Change password
│   │   │   ├── login/page.tsx             # Login page
│   │   │   ├── register/page.tsx          # Registration page
│   │   │   ├── forgot-password/page.tsx   # Forgot password
│   │   │   ├── reset-password/page.tsx    # Reset password
│   │   │   ├── verify-email/page.tsx      # Email verification
│   │   │   ├── layout.tsx                 # Root layout
│   │   │   ├── page.tsx                   # Landing page
│   │   │   └── globals.css                # Global styles
│   │   ├── components/        # React components
│   │   │   ├── ui/            # Reusable UI components
│   │   │   │   ├── avatar.tsx             # Avatar component
│   │   │   │   ├── badge.tsx              # Badge component
│   │   │   │   ├── button.tsx             # Button component
│   │   │   │   ├── card.tsx               # Card component
│   │   │   │   ├── dialog.tsx             # Dialog component
│   │   │   │   ├── dropdown-menu.tsx      # Dropdown menu
│   │   │   │   ├── input.tsx              # Input component
│   │   │   │   ├── label.tsx              # Label component
│   │   │   │   ├── pagination.tsx         # Pagination component
│   │   │   │   ├── select.tsx             # Select component
│   │   │   │   ├── sheet.tsx              # Sheet component
│   │   │   │   ├── table.tsx              # Table component
│   │   │   │   └── textarea.tsx           # Textarea component
│   │   │   ├── header.tsx                 # Navigation header
│   │   │   ├── sidebar.tsx                # Dashboard sidebar
│   │   │   ├── user-profile.tsx          # User profile dropdown
│   │   │   └── delete-confirmation-modal.tsx # Confirmation modal
│   │   ├── lib/               # Utility functions
│   │   │   ├── api.ts          # API client functions
│   │   │   ├── auth.tsx        # Authentication context
│   │   │   ├── error-handler.ts # Error handling utilities
│   │   │   └── utils.ts        # General utilities
│   │   └── data/               # Mock data and constants
│   │       └── dummy-data.ts   # Sample data
│   ├── public/                 # Static assets
│   ├── components.json         # shadcn/ui configuration
│   ├── next.config.ts          # Next.js configuration
│   ├── package.json            # Node.js dependencies
│   ├── tsconfig.json           # TypeScript configuration
│   └── tailwind.config.js      # Tailwind CSS configuration
├── docs/                       # Detailed documentation
│   ├── EMAIL_SETUP_GUIDE.md    # Email configuration guide
│   ├── FRONTEND_INTEGRATION.md  # Frontend development guide
│   └── PASSWORD_RESET_GUIDE.md  # Password reset implementation guide
├── .gitignore                  # Git ignore rules
└── README.md                   # Project documentation
```

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
# Clone the repository
git clone https://github.com/yourusername/admincraft.git

# Navigate to the project directory
cd admincraft
```

### 2. Database Setup

#### Install PostgreSQL

**macOS (using Homebrew):**
```bash
# Install PostgreSQL
brew install postgresql

# Start PostgreSQL service
brew services start postgresql

# Verify installation
psql --version
```

**Ubuntu/Debian:**
```bash
# Update package list
sudo apt update

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Verify installation
psql --version
```

**Windows:**
1. Download PostgreSQL from [postgresql.org](https://www.postgresql.org/download/windows/)
2. Run the installer and follow the setup wizard
3. Remember the password you set for the `postgres` user
4. Verify installation by opening Command Prompt and running `psql --version`

#### Create Database

```bash
# Connect to PostgreSQL as superuser
psql -U postgres

# Create database
CREATE DATABASE admincraft;

# Create user (optional but recommended)
CREATE USER admincraft_user WITH PASSWORD 'your_secure_password';

# Grant privileges
GRANT ALL PRIVILEGES ON DATABASE admincraft TO admincraft_user;

# Exit PostgreSQL
\q
```

## 🔧 Backend Setup

### 1. Navigate to Backend Directory

```bash
cd backend
```

### 2. Create Python Virtual Environment

```bash
# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate

# On Windows:
venv\Scripts\activate

# Verify activation (you should see (venv) in your prompt)
which python  # macOS/Linux
where python  # Windows
```

### 3. Install Python Dependencies

```bash
# Upgrade pip
pip install --upgrade pip

# Install dependencies
pip install -r requirements.txt

# Verify installation
pip list
```

### 4. Create Uploads Directory

```bash
# Create uploads directory structure
mkdir -p uploads/profile_pictures

# Set proper permissions (macOS/Linux)
chmod 755 uploads
chmod 755 uploads/profile_pictures
```

### 5. Environment Configuration

```bash
# Copy environment template
cp env_template.txt .env

# Edit the .env file with your actual values
# Use your preferred text editor
nano .env  # Linux/macOS
notepad .env  # Windows
```

**Required Environment Variables:**

```env
# Database Configuration
DATABASE_URL=postgresql://admincraft_user:your_secure_password@localhost:5432/admincraft

# JWT Configuration
SECRET_KEY=your-super-secret-key-here-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080

# Email Configuration (Gmail SMTP)
EMAIL_ADDRESS=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
FROM_NAME=AdminCraft Backend
```

### 6. Database Migration

```bash
# Run database migrations
alembic upgrade head

# Verify tables were created
psql -U admincraft_user -d admincraft -c "\dt"
```

### 7. Test Backend Server

```bash
# Start the development server
uvicorn main:app --reload --host 0.0.0.0 --port 8000

# The server will start on http://localhost:8000
# API documentation will be available at http://localhost:8000/docs
```

## 🎨 Frontend Setup

### 1. Navigate to Frontend Directory

```bash
# From project root
cd frontend
```

### 2. Install Node.js Dependencies

```bash
# Install dependencies
npm install

# Or using yarn
yarn install

# Verify installation
npm list --depth=0
```

### 3. Environment Configuration

Create a `.env.local` file in the frontend directory:

```bash
# Create environment file
touch .env.local  # macOS/Linux
type nul > .env.local  # Windows

# Add the following content
echo "NEXT_PUBLIC_API_URL=http://localhost:8000" >> .env.local
```

### 4. Test Frontend Server

```bash
# Start the development server
npm run dev

# Or using yarn
yarn dev

# The application will start on http://localhost:3000
```

## 🗄️ Database Setup

### Database Schema

The application uses the following main tables:

- **accounts**: User account information
- **profiles**: Extended user profile data
- **email_verifications**: Email verification tokens
- **password_resets**: Password reset tokens

### Migration Commands

```bash
# Create a new migration
alembic revision --autogenerate -m "Description of changes"

# Apply migrations
alembic upgrade head

# Rollback migration
alembic downgrade -1

# Check current migration status
alembic current

# View migration history
alembic history
```

## ⚙️ Environment Configuration

### Backend Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# ===============================
# Database Configuration
# ===============================
DATABASE_URL=postgresql://username:password@localhost:5432/admincraft

# ===============================
# JWT Configuration
# ===============================
SECRET_KEY=your-super-secret-key-here-change-this-in-production
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=10080

# ===============================
# Email Configuration
# ===============================
EMAIL_ADDRESS=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
FROM_NAME=AdminCraft Backend

# ===============================
# Application Settings
# ===============================
DEBUG=True
APP_NAME=AdminCraft
FRONTEND_URL=http://localhost:3000
```

### Frontend Environment Variables

Create a `.env.local` file in the `frontend/` directory:

```env
# API Configuration
NEXT_PUBLIC_API_URL=http://localhost:8000

# Application Settings
NEXT_PUBLIC_APP_NAME=AdminCraft
NEXT_PUBLIC_APP_VERSION=1.0.0
```

## 🚀 Running the Application

### Development Mode

#### Start Backend Server

```bash
# Navigate to backend directory
cd backend

# Activate virtual environment
source venv/bin/activate  # macOS/Linux
venv\Scripts\activate      # Windows

# Start the server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

#### Start Frontend Server

```bash
# Navigate to frontend directory (in a new terminal)
cd frontend

# Start the development server
npm run dev
```

### Production Mode

#### Backend Production

```bash
# Install production dependencies
pip install gunicorn

# Start with Gunicorn
gunicorn main:app -w 4 -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:8000
```

#### Frontend Production

```bash
# Build the application
npm run build

# Start production server
npm start
```

## 📚 API Documentation

### Access API Documentation

- **Swagger UI**: http://localhost:8000/docs
- **ReDoc**: http://localhost:8000/redoc
- **OpenAPI JSON**: http://localhost:8000/openapi.json

### Authentication Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/register` | User registration |
| POST | `/api/login` | User login |
| POST | `/api/logout` | User logout |
| GET | `/api/verify-email` | Email verification |
| POST | `/api/resend-verification` | Resend verification email |
| POST | `/api/forgot-password` | Request password reset |
| POST | `/api/reset-password` | Reset password |
| PUT | `/api/update-password` | Update password |

### User Management Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |
| GET | `/api/users/{id}` | Get user by ID |
| POST | `/api/users` | Create new user |
| PUT | `/api/users/{id}` | Update user |
| DELETE | `/api/users/{id}` | Delete user |
| PATCH | `/api/users/{id}/activate` | Activate user |
| PATCH | `/api/users/{id}/deactivate` | Deactivate user |

### Profile Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/profile` | Get user profile |
| PUT | `/api/profile` | Update user profile |

### Utility Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/password-requirements` | Get password requirements |
| POST | `/api/users/import/preview` | Preview CSV import |
| POST | `/api/users/import/confirm` | Confirm CSV import |
| GET | `/api/users/export` | Export users to CSV |

## 🔐 Authentication Flow

### User Registration Flow

1. **User submits registration form** with email, password, and full name
2. **Backend validates input data** using Pydantic schemas
3. **Password is hashed** using bcrypt with salt
4. **User record is created** in the accounts table
5. **Profile record is created** automatically
6. **Verification email is sent** with unique token
7. **User clicks verification link** in email
8. **Account is activated** and user can login

### Login Flow

1. **User submits login credentials** (email and password)
2. **Backend validates credentials** against database
3. **Email verification status is checked**
4. **JWT access token is generated** with user information
5. **Token is returned** to frontend with user data
6. **Frontend stores token** in localStorage
7. **Token is included** in subsequent API requests

### Password Reset Flow

1. **User requests password reset** by entering email
2. **Reset token is generated** and stored in database
3. **Reset email is sent** with secure token link
4. **User clicks reset link** in email
5. **New password is validated** against requirements
6. **Password is updated** in database
7. **Reset token is invalidated** for security

## 📁 File Upload Setup

### Backend File Upload Configuration

The application supports file uploads for user profile pictures:

1. **Uploads directory structure**:
   ```
   backend/
   └── uploads/
       └── profile_pictures/
   ```

2. **File validation**:
   - Supported formats: PNG, JPG, JPEG
   - Maximum file size: 5MB
   - Automatic image resizing and optimization

3. **Security measures**:
   - File type validation
   - File size limits
   - Secure filename generation
   - Path traversal protection

### Frontend File Upload

The frontend includes:
- **Drag and drop** file upload interface
- **Image preview** before upload
- **Progress indicators** during upload
- **Error handling** for failed uploads

## 📧 Email Configuration

### Gmail SMTP Setup

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. **Update environment variables**:
   ```env
   EMAIL_ADDRESS=your-email@gmail.com
   EMAIL_PASSWORD=your-16-character-app-password
   FROM_NAME=AdminCraft Backend
   ```

### Other Email Providers

For other SMTP providers, update the configuration in `utils/email_utils.py`:

```python
# SMTP Configuration
SMTP_HOST = "smtp.your-provider.com"
SMTP_PORT = 587  # or 465 for SSL
SMTP_USERNAME = "your-email@domain.com"
SMTP_PASSWORD = "your-password"
```

### Email Templates

The application sends the following emails:
- **Verification emails** for account activation
- **Password reset emails** with secure tokens
- **Welcome emails** after successful registration

## 🚀 Deployment

### Backend Deployment (Railway/Heroku/Render)

1. **Prepare for deployment**:
   ```bash
   cd backend
   
   # Freeze dependencies
   pip freeze > requirements.txt
   
   # Create Procfile
   echo "web: uvicorn main:app --host 0.0.0.0 --port \$PORT" > Procfile
   ```

2. **Set environment variables** in your deployment platform:
   - `DATABASE_URL`
   - `SECRET_KEY`
   - `EMAIL_ADDRESS`
   - `EMAIL_PASSWORD`

3. **Configure database** (PostgreSQL addon)

4. **Deploy** using platform CLI or dashboard

### Frontend Deployment (Vercel/Netlify)

1. **Build the application**:
   ```bash
   cd frontend
   npm run build
   ```

2. **Set environment variables**:
   - `NEXT_PUBLIC_API_URL`: Your backend API URL

3. **Deploy** using Vercel CLI or dashboard:
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel
   ```

### Docker Deployment (Optional)

#### Backend Dockerfile

```dockerfile
FROM python:3.11-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    gcc \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements and install Python dependencies
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Copy application code
COPY . .

# Create uploads directory
RUN mkdir -p uploads/profile_pictures

# Expose port
EXPOSE 8000

# Start command
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

#### Frontend Dockerfile

```dockerfile
FROM node:18-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci --only=production

# Copy source code
COPY . .

# Build application
RUN npm run build

# Expose port
EXPOSE 3000

# Start command
CMD ["npm", "start"]
```

#### Docker Compose

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15
    environment:
      POSTGRES_DB: admincraft
      POSTGRES_USER: admincraft_user
      POSTGRES_PASSWORD: your_password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: ./backend
    ports:
      - "8000:8000"
    environment:
      DATABASE_URL: postgresql://admincraft_user:your_password@postgres:5432/admincraft
      SECRET_KEY: your-secret-key
      EMAIL_ADDRESS: your-email@gmail.com
      EMAIL_PASSWORD: your-app-password
    depends_on:
      - postgres

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      NEXT_PUBLIC_API_URL: http://localhost:8000
    depends_on:
      - backend

volumes:
  postgres_data:
```

## 🔧 Troubleshooting

### Common Issues

#### Backend Issues

1. **Database Connection Error**:
   ```bash
   # Check PostgreSQL service
   sudo systemctl status postgresql  # Linux
   brew services list | grep postgresql  # macOS
   
   # Test connection
   psql -U admincraft_user -d admincraft -c "SELECT version();"
   ```

2. **Import Errors**:
   ```bash
   # Ensure virtual environment is activated
   source venv/bin/activate  # macOS/Linux
   venv\Scripts\activate      # Windows
   
   # Reinstall dependencies
   pip install -r requirements.txt
   ```

3. **Port Already in Use**:
   ```bash
   # Find process using port 8000
   lsof -i :8000  # macOS/Linux
   netstat -ano | findstr :8000  # Windows
   
   # Kill process
   kill -9 <PID>  # macOS/Linux
   taskkill /PID <PID> /F  # Windows
   ```

#### Frontend Issues

1. **Build Errors**:
   ```bash
   # Clear cache and reinstall
   rm -rf node_modules package-lock.json
   npm install
   
   # Check TypeScript errors
   npm run build
   ```

2. **API Connection Issues**:
   ```bash
   # Check backend is running
   curl http://localhost:8000/docs
   
   # Verify environment variables
   cat .env.local
   ```

#### Database Issues

1. **Migration Errors**:
   ```bash
   # Check migration status
   alembic current
   
   # Reset migrations (development only)
   alembic downgrade base
   alembic upgrade head
   ```

2. **Permission Errors**:
   ```bash
   # Fix uploads directory permissions
   chmod 755 uploads
   chmod 755 uploads/profile_pictures
   ```

### Performance Optimization

1. **Database Optimization**:
   - Add indexes for frequently queried columns
   - Use connection pooling
   - Optimize queries with EXPLAIN ANALYZE

2. **Frontend Optimization**:
   - Enable Next.js image optimization
   - Use React.memo for expensive components
   - Implement code splitting

3. **Backend Optimization**:
   - Use async/await for I/O operations
   - Implement caching with Redis
   - Use background tasks for email sending

## 🤝 Contributing

We welcome contributions! Please follow these guidelines:

### Development Workflow

1. **Fork the repository**
2. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```
3. **Make your changes**:
   - Follow PEP 8 for Python code
   - Use TypeScript for all frontend code
   - Write tests for new features
   - Update documentation as needed
4. **Commit your changes**:
   ```bash
   git commit -m "Add amazing feature"
   ```
5. **Push to the branch**:
   ```bash
   git push origin feature/amazing-feature
   ```
6. **Open a Pull Request**

### Code Style Guidelines

#### Python (Backend)
- Follow PEP 8 style guide
- Use type hints
- Write docstrings for functions
- Use meaningful variable names

#### TypeScript (Frontend)
- Use strict TypeScript configuration
- Follow ESLint rules
- Use functional components with hooks
- Implement proper error handling

### Testing

```bash
# Backend tests
cd backend
python -m pytest

# Frontend tests
cd frontend
npm test
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [FastAPI](https://fastapi.tiangolo.com/) - Modern, fast web framework for building APIs
- [Next.js](https://nextjs.org/) - The React Framework for Production
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautifully designed components
- [SQLAlchemy](https://www.sqlalchemy.org/) - Python SQL toolkit and ORM
- [PostgreSQL](https://www.postgresql.org/) - The world's most advanced open source relational database

## 📚 Additional Documentation

For detailed implementation guides and advanced configuration:

- **[Email Setup Guide](docs/EMAIL_SETUP_GUIDE.md)** - Complete email configuration and troubleshooting
- **[Frontend Integration Guide](docs/FRONTEND_INTEGRATION.md)** - Frontend development and API integration
- **[Password Reset Guide](docs/PASSWORD_RESET_GUIDE.md)** - Password reset implementation and security

## 📞 Support

If you have any questions or need help getting started:

1. **Check the [Issues](https://github.com/yourusername/admincraft/issues) page**
2. **Create a new issue** if your question isn't answered
3. **Join our community discussions**
4. **Contact the developer** using the links at the top of this README

---

**Happy Coding! 🎉**

Built with ❤️ using FastAPI, Next.js, and modern web technologies.

**AdminCraft** - Your complete solution for modern admin dashboards.