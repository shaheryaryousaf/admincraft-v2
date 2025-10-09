# Frontend API Integration

This document explains how the frontend integrates with the backend API for authentication and user management.

## 🚀 Quick Start

### 1. Environment Setup

Create a `.env.local` file in the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 2. Start the Application

```bash
# Start backend (from backend directory)
uvicorn main:app --reload

# Start frontend (from frontend directory)
npm run dev
```

## 🔐 Authentication Flow

### Login Process

1. **User submits login form** with email and password
2. **Frontend calls API** at `POST /api/login`
3. **Backend validates credentials** and returns JWT token + user data
4. **Frontend stores token** in localStorage
5. **Success toast** is displayed
6. **Redirect to dashboard** after 2 seconds

### Token Management

- **Storage**: JWT token stored in `localStorage` as `auth_token`
- **User Data**: User information stored in `localStorage` as `user_data`
- **Auto-include**: Token automatically included in API requests
- **Persistence**: Auth state persists across browser sessions

## 📁 File Structure

```
frontend/src/
├── lib/
│   ├── api.ts              # API service with HTTP methods
│   ├── auth.tsx            # Auth context and hooks
│   └── error-handler.ts    # Error handling utilities
├── app/
│   ├── login/page.tsx      # Login page with API integration
│   ├── dashboard/page.tsx  # Protected dashboard page
│   └── layout.tsx          # Root layout with AuthProvider
```

## 🔧 API Service

### Key Methods

```typescript
// Login
await apiService.login({ email, password })

// Token management
apiService.getToken()
apiService.setToken(token)
apiService.removeToken()

// User data management
apiService.getUserData()
apiService.setUserData(userData)
apiService.removeUserData()

// Authentication check
apiService.isAuthenticated()
```

### Error Handling

- **Consistent error messages** from API responses
- **Toast notifications** for user feedback
- **Automatic token cleanup** on authentication errors
- **Graceful fallbacks** for network issues

## 🛡️ Protected Routes

### Using withAuth HOC

```typescript
import { withAuth } from '@/lib/auth';

function MyProtectedPage() {
  return <div>Protected content</div>;
}

export default withAuth(MyProtectedPage);
```

### Using useAuth Hook

```typescript
import { useAuth } from '@/lib/auth';

function MyComponent() {
  const { user, isAuthenticated, logout } = useAuth();
  
  if (!isAuthenticated) {
    return <div>Please log in</div>;
  }
  
  return <div>Welcome, {user?.name}!</div>;
}
```

## 🔄 State Management

### Auth Context

- **Global auth state** managed by React Context
- **Automatic persistence** from localStorage
- **Loading states** for better UX
- **Error handling** with automatic cleanup

### User Data Structure

```typescript
interface LoginResponse {
  id: string;        // User ID
  name: string;       // Full name
  email: string;     // Email address
  token: string;     // JWT access token
}
```

## 🎨 UI Components

### Toast Notifications

- **Success**: Green toast for successful login
- **Error**: Red toast for authentication errors
- **Duration**: 3-4 seconds based on message type
- **Position**: Top-right corner

### Loading States

- **Button disabled** during API calls
- **Loading text** ("Signing in...")
- **Spinner** for protected route loading

## 🚨 Error Scenarios

### Common Errors

1. **Invalid credentials**: "Invalid email or password"
2. **Email not verified**: "Please verify your email address"
3. **Network error**: "An error occurred. Please try again"
4. **Server error**: "Server error. Please try again later"

### Error Handling Flow

1. **API call fails** with specific error message
2. **Error handler** extracts user-friendly message
3. **Toast notification** displays error
4. **Console logging** for debugging
5. **Form remains** in error state for retry

## 🔧 Development Tips

### Testing Login

1. **Start both servers** (backend + frontend)
2. **Navigate to** `http://localhost:3000/login`
3. **Use test credentials** from your database
4. **Check browser console** for any errors
5. **Verify localStorage** has token and user data

### Debugging

- **Check Network tab** for API calls
- **Verify API URL** in environment variables
- **Check backend logs** for authentication errors
- **Use browser dev tools** to inspect localStorage

## 📝 Next Steps

- [ ] Add registration API integration
- [ ] Implement password reset flow
- [ ] Add profile management
- [ ] Implement role-based access control
- [ ] Add API interceptors for token refresh
- [ ] Add offline support and caching
