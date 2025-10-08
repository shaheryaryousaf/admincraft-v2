# 🚀 AdminCraft

> A modern, full-stack web application boilerplate with authentication, CRUD operations, and admin dashboard capabilities.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python](https://img.shields.io/badge/Python-3.11+-blue.svg)](https://python.org)
[![Next.js](https://img.shields.io/badge/Next.js-14+-black.svg)](https://nextjs.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104+-green.svg)](https://fastapi.tiangolo.com)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Project Structure](#-project-structure)
- [Quick Start](#-quick-start)
- [Configuration](#-configuration)
- [API Documentation](#-api-documentation)
- [Frontend Features](#-frontend-features)
- [Backend Features](#-backend-features)
- [Database Setup](#-database-setup)
- [Authentication](#-authentication)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 Authentication & Security
- JWT-based authentication
- Password hashing with bcrypt
- Email verification system
- Password reset functionality
- Role-based access control
- Secure session management

### 🎨 Frontend (Next.js)
- Modern React 18 with TypeScript
- Responsive admin dashboard
- User management interface
- Analytics dashboard
- Profile management
- Settings configuration
- Beautiful UI with Tailwind CSS
- Component library with shadcn/ui

### ⚡ Backend (FastAPI)
- High-performance Python API
- Automatic API documentation
- Database migrations with Alembic
- CRUD operations for all entities
- File upload handling
- Email service integration
- Comprehensive error handling
- Input validation with Pydantic

### 🗄️ Database & ORM
- PostgreSQL database support
- SQLAlchemy ORM
- Database migrations
- Connection pooling
- Query optimization

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14+ with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **State Management**: React Context + useState
- **HTTP Client**: Fetch API
- **Icons**: Lucide React

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy
- **Migrations**: Alembic
- **Authentication**: JWT + bcrypt
- **Email**: SMTP integration
- **Validation**: Pydantic
- **Server**: Uvicorn

### Development Tools
- **Package Manager**: npm/yarn (Frontend), pip (Backend)
- **Environment**: python-dotenv
- **Code Quality**: ESLint, Prettier
- **Version Control**: Git

## 📁 Project Structure

```
admincraft/
├── backend/                 # FastAPI backend
│   ├── apis/               # API route handlers
│   │   ├── auth.py         # Authentication endpoints
│   │   ├── users.py        # User management endpoints
│   │   └── general.py      # General endpoints
│   ├── models/             # Database models
│   │   └── models.py       # SQLAlchemy models
│   ├── schemas/            # Pydantic schemas
│   │   └── schemas.py      # Request/response schemas
│   ├── utils/              # Utility functions
│   │   ├── auth_utils.py   # Authentication utilities
│   │   ├── email_utils.py  # Email service utilities
│   │   └── password_utils.py # Password utilities
│   ├── uploads/            # File upload directory
│   ├── main.py             # FastAPI application entry point
│   ├── db_config.py        # Database configuration
│   ├── db_connection.py    # Database connection setup
│   └── requirements.txt    # Python dependencies
├── frontend/               # Next.js frontend
│   ├── src/
│   │   ├── app/           # Next.js App Router pages
│   │   │   ├── dashboard/ # Admin dashboard pages
│   │   │   ├── login/     # Authentication pages
│   │   │   └── register/  # User registration
│   │   ├── components/   # React components
│   │   │   ├── ui/        # Reusable UI components
│   │   │   ├── header.tsx # Navigation header
│   │   │   └── sidebar.tsx # Dashboard sidebar
│   │   ├── lib/           # Utility functions
│   │   └── data/          # Mock data and constants
│   ├── public/            # Static assets
│   └── package.json       # Node.js dependencies
├── .gitignore             # Git ignore rules
└── README.md              # Project documentation
```

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18+ and npm/yarn
- **Python** 3.11+
- **PostgreSQL** 12+
- **Git**

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/admincraft.git
cd admincraft
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On macOS/Linux:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Copy environment template
cp env_template.txt .env

# Edit .env file with your database credentials
# DATABASE_URL=postgresql://username:password@localhost:5432/admincraft
# JWT_SECRET_KEY=your-secret-key
# SMTP_HOST=your-smtp-host
# SMTP_PORT=587
# SMTP_USERNAME=your-email
# SMTP_PASSWORD=your-password

# Run database migrations
alembic upgrade head

# Start the backend server
uvicorn main:app --reload
```

The backend will be available at `http://localhost:8000`

### 3. Frontend Setup

```bash
# Navigate to frontend directory (from project root)
cd frontend

# Install dependencies
npm install
# or
yarn install

# Start the development server
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`

### 4. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Alternative API Docs**: http://localhost:8000/redoc

## ⚙️ Configuration

### Environment Variables

Create a `.env` file in the `backend/` directory:

```env
# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/admincraft

# JWT Configuration
JWT_SECRET_KEY=your-super-secret-jwt-key
JWT_ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30

# Email Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USERNAME=your-email@gmail.com
SMTP_PASSWORD=your-app-password
SMTP_FROM_EMAIL=your-email@gmail.com

# Application Settings
APP_NAME=AdminCraft
DEBUG=True
```

### Frontend Configuration

The frontend automatically connects to the backend API. Update the API base URL in your components if needed:

```typescript
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';
```

## 📚 API Documentation

### Authentication Endpoints

- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `POST /auth/refresh` - Refresh access token
- `POST /auth/forgot-password` - Request password reset
- `POST /auth/reset-password` - Reset password

### User Management Endpoints

- `GET /users/` - Get all users
- `GET /users/{id}` - Get user by ID
- `POST /users/` - Create new user
- `PUT /users/{id}` - Update user
- `DELETE /users/{id}` - Delete user

### General Endpoints

- `GET /health` - Health check
- `GET /dashboard/stats` - Dashboard statistics

## 🎨 Frontend Features

### Dashboard Pages
- **Analytics**: Charts and statistics
- **Users**: User management interface
- **Profile**: User profile management
- **Settings**: Application settings
- **Reports**: Data reports and exports

### Components
- **Responsive Design**: Mobile-first approach
- **Dark/Light Mode**: Theme switching capability
- **Data Tables**: Sortable and filterable tables
- **Forms**: Validated input forms
- **Modals**: Confirmation and data entry modals
- **Navigation**: Sidebar and header navigation

## ⚡ Backend Features

### Authentication System
- JWT token-based authentication
- Password hashing with bcrypt
- Email verification workflow
- Password reset functionality
- Role-based permissions

### Database Features
- SQLAlchemy ORM integration
- Database migrations with Alembic
- Connection pooling
- Query optimization
- Data validation

### API Features
- Automatic OpenAPI documentation
- Request/response validation
- Error handling middleware
- CORS configuration
- File upload support

## 🗄️ Database Setup

### PostgreSQL Installation

**macOS (using Homebrew):**
```bash
brew install postgresql
brew services start postgresql
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql
```

**Windows:**
Download and install from [postgresql.org](https://www.postgresql.org/download/windows/)

### Create Database

```sql
-- Connect to PostgreSQL
psql -U postgres

-- Create database
CREATE DATABASE admincraft;

-- Create user (optional)
CREATE USER admincraft_user WITH PASSWORD 'your_password';
GRANT ALL PRIVILEGES ON DATABASE admincraft TO admincraft_user;
```

### Run Migrations

```bash
cd backend
alembic upgrade head
```

## 🔐 Authentication

### User Registration Flow
1. User submits registration form
2. Backend validates input data
3. Password is hashed with bcrypt
4. User record is created in database
5. Verification email is sent
6. User clicks verification link
7. Account is activated

### Login Flow
1. User submits login credentials
2. Backend validates email/password
3. JWT access token is generated
4. Token is returned to frontend
5. Frontend stores token for API requests

### Password Reset Flow
1. User requests password reset
2. Reset token is generated and stored
3. Reset email is sent with token
4. User clicks reset link
5. New password is set
6. Reset token is invalidated

## 🚀 Deployment

### Backend Deployment (Railway/Heroku)

1. **Prepare for deployment:**
```bash
cd backend
pip freeze > requirements.txt
```

2. **Set environment variables** in your deployment platform
3. **Configure database** (PostgreSQL addon)
4. **Deploy** using your platform's CLI or dashboard

### Frontend Deployment (Vercel/Netlify)

1. **Build the application:**
```bash
cd frontend
npm run build
```

2. **Set environment variables:**
   - `NEXT_PUBLIC_API_URL`: Your backend API URL

3. **Deploy** using Vercel CLI or dashboard

### Docker Deployment (Optional)

```dockerfile
# Backend Dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines

- Follow PEP 8 for Python code
- Use TypeScript for all frontend code
- Write tests for new features
- Update documentation as needed
- Use meaningful commit messages

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [FastAPI](https://fastapi.tiangolo.com/) - Modern, fast web framework for building APIs
- [Next.js](https://nextjs.org/) - The React Framework for Production
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) - Beautifully designed components
- [SQLAlchemy](https://www.sqlalchemy.org/) - Python SQL toolkit and ORM

## 📞 Support

If you have any questions or need help getting started, please:

1. Check the [Issues](https://github.com/yourusername/admincraft/issues) page
2. Create a new issue if your question isn't answered
3. Join our community discussions

---

**Happy Coding! 🎉**

Built with ❤️ using FastAPI, Next.js, and modern web technologies.
