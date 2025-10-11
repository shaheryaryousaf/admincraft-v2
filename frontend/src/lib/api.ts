import { ApiError } from './error-handler';

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// API Response Types
export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  id: string;
  name: string;
  email: string;
  token: string;
}

export interface PasswordUpdateRequest {
  current_password: string;
  new_password: string;
  confirm_new_password: string;
}

export interface PasswordUpdateResponse {
  message: string;
}

export interface ApiErrorResponse {
  detail: string;
}

// User interfaces
export interface User {
  id: string;
  full_name: string;
  email: string;
  phone_number?: string;
  gender?: string;
  profile_picture?: string;
  street_address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  bio?: string;
  status: string;
  added_by: string;
  created_at: string;
}

export interface UsersResponse {
  users: User[];
}

export interface Profile {
  id: string;
  account_id: string;
  full_name: string;
  email: string;
  gender?: string;
  phone_number?: string;
  street_address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  bio?: string;
  created_at: string;
  updated_at: string;
}

export interface ProfileUpdate {
  full_name?: string;
  gender?: string;
  phone_number?: string;
  street_address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  bio?: string;
}

export interface EmailVerificationResponse {
  success: boolean;
  message: string;
  email?: string;
  verified?: boolean;
}

export interface PasswordResetResponse {
  success: boolean;
  message: string;
  email?: string;
}

export interface CsvImportRow {
  row_number: number;
  full_name: string;
  email: string;
  phone_number?: string;
  gender?: string;
  street_address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  country?: string;
  bio?: string;
  errors?: string[];
}

export interface CsvImportPreviewResponse {
  success: boolean;
  total_rows: number;
  valid_rows: number;
  invalid_rows: number;
  errors: string[];
  data: CsvImportRow[];
  extra_columns: string[];
}

export interface CsvImportConfirmResponse {
  success: boolean;
  message: string;
  imported_count: number;
  failed_count: number;
  imported_users: Array<{
    id: string;
    full_name: string;
    email: string;
    row_number: number;
  }>;
  failed_imports: Array<{
    row_number: number;
    email: string;
    errors: string[];
  }>;
}

// API Service Class
class ApiService {
  private baseURL: string;

  // ============================
  // Constructor
  // Initialize the ApiService with base URL configuration
  // ============================
  constructor(baseURL: string = API_BASE_URL) {
    this.baseURL = baseURL;
  }

  // ============================
  // Generic Request Method
  // Handle all HTTP requests with authentication, error handling, and response parsing
  // ============================
  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseURL}${endpoint}`;
    
    const defaultHeaders: Record<string, string> = {
      'Content-Type': 'application/json',
    };

    // Add authorization header if token exists
    const token = this.getToken();
    if (token) {
      defaultHeaders['Authorization'] = `Bearer ${token}`;
    }

    const config: RequestInit = {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        const errorData: ApiErrorResponse = await response.json().catch(() => ({
          detail: `HTTP ${response.status}: ${response.statusText}`,
        }));
        throw new ApiError(errorData.detail, response.status, errorData);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new ApiError(error.message);
      }
      throw new ApiError('An unexpected error occurred');
    }
  }

  // ============================
  // User Login
  // Authenticate user with email and password credentials
  // ============================
  async login(credentials: LoginRequest): Promise<LoginResponse> {
    return this.request<LoginResponse>('/api/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  }

  // ============================
  // User Registration
  // Create new user account with provided user data
  // ============================
  async register(userData: Record<string, unknown>): Promise<unknown> {
    return this.request('/api/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // ============================
  // User Logout
  // End user session and invalidate authentication
  // ============================
  async logout(): Promise<void> {
    return this.request('/api/logout', {
      method: 'POST',
    });
  }

  // ============================
  // Update Password
  // Change user password with current password verification
  // ============================
  async updatePassword(passwordData: PasswordUpdateRequest): Promise<PasswordUpdateResponse> {
    return this.request<PasswordUpdateResponse>('/api/update-password', {
      method: 'PUT',
      body: JSON.stringify(passwordData),
    });
  }

  // ============================
  // Get Authentication Token
  // Retrieve stored JWT token from localStorage
  // ============================
  getToken(): string | null {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('auth_token');
    }
    return null;
  }

  // ============================
  // Set Authentication Token
  // Store JWT token in localStorage for future requests
  // ============================
  setToken(token: string): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('auth_token', token);
    }
  }

  // ============================
  // Remove Authentication Token
  // Clear JWT token from localStorage
  // ============================
  removeToken(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
    }
  }

  // ============================
  // Get User Data
  // Retrieve stored user information from localStorage
  // ============================
  getUserData(): LoginResponse | null {
    if (typeof window !== 'undefined') {
      const userData = localStorage.getItem('user_data');
      return userData ? JSON.parse(userData) : null;
    }
    return null;
  }

  // ============================
  // Set User Data
  // Store user information in localStorage for session persistence
  // ============================
  setUserData(userData: LoginResponse): void {
    if (typeof window !== 'undefined') {
      localStorage.setItem('user_data', JSON.stringify(userData));
    }
  }

  // ============================
  // Remove User Data
  // Clear user information from localStorage
  // ============================
  removeUserData(): void {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('user_data');
    }
  }

  // ============================
  // Check Authentication Status
  // Verify if user has valid authentication token
  // ============================
  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // ============================
  // Clear Authentication Data
  // Remove all stored authentication and user data
  // ============================
  clearAuthData(): void {
    this.removeToken();
    this.removeUserData();
  }

  // ============================
  // Get All Users
  // Retrieve list of all users from the system
  // ============================
  async getAllUsers(): Promise<UsersResponse> {
    return this.request<UsersResponse>('/api/users', {
      method: 'GET',
    });
  }

  // ============================
  // Get User By ID
  // Retrieve specific user details by user identifier
  // ============================
  async getUserById(userId: string): Promise<User> {
    return this.request<User>(`/api/users/${userId}`, {
      method: 'GET',
    });
  }

  // ============================
  // Delete User
  // Permanently remove user from the system
  // ============================
  async deleteUser(userId: string): Promise<{ message: string }> {
    return this.request<{ message: string }>(`/api/users/${userId}`, {
      method: 'DELETE',
    });
  }

  // ============================
  // Create User
  // Add new user to the system with profile picture support
  // ============================
  async createUser(userData: FormData): Promise<User> {
    const url = `${this.baseURL}/api/users`;
    
    const token = this.getToken();
    const headers: Record<string, string> = {};
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: userData,
      });
      
      if (!response.ok) {
        const errorData: ApiErrorResponse = await response.json().catch(() => ({
          detail: `HTTP ${response.status}: ${response.statusText}`,
        }));
        throw new ApiError(errorData.detail, response.status, errorData);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new ApiError(error.message);
      }
      throw new ApiError('An unexpected error occurred');
    }
  }

  // ============================
  // Update User
  // Modify existing user information with profile picture support
  // ============================
  async updateUser(userId: string, userData: FormData): Promise<User> {
    const url = `${this.baseURL}/api/users/${userId}`;
    
    const token = this.getToken();
    const headers: Record<string, string> = {};
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers,
        body: userData,
      });
      
      if (!response.ok) {
        const errorData: ApiErrorResponse = await response.json().catch(() => ({
          detail: `HTTP ${response.status}: ${response.statusText}`,
        }));
        throw new ApiError(errorData.detail, response.status, errorData);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new ApiError(error.message);
      }
      throw new ApiError('An unexpected error occurred');
    }
  }

  // ============================
  // Deactivate User
  // Disable user account without permanent deletion
  // ============================
  async deactivateUser(userId: string): Promise<{ message: string; id: string; full_name: string; email: string; status: string }> {
    return this.request<{ message: string; id: string; full_name: string; email: string; status: string }>(`/api/users/${userId}/deactivate`, {
      method: 'PATCH',
    });
  }

  // ============================
  // Activate User
  // Re-enable previously deactivated user account
  // ============================
  async activateUser(userId: string): Promise<{ message: string; id: string; full_name: string; email: string; status: string }> {
    return this.request<{ message: string; id: string; full_name: string; email: string; status: string }>(`/api/users/${userId}/activate`, {
      method: 'PATCH',
    });
  }

  // ============================
  // Get Profile
  // Retrieve current user profile information
  // ============================
  async getProfile(): Promise<Profile> {
    return this.request<Profile>('/api/profile', {
      method: 'GET',
    });
  }

  // ============================
  // Update Profile
  // Modify current user profile information
  // ============================
  async updateProfile(profileData: ProfileUpdate): Promise<Profile> {
    return this.request<Profile>('/api/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // ============================
  // Verify Email
  // Confirm email address using verification token
  // ============================
  async verifyEmail(token: string): Promise<EmailVerificationResponse> {
    return this.request<EmailVerificationResponse>(`/api/verify-email?token=${encodeURIComponent(token)}`, {
      method: 'GET',
    });
  }

  // ============================
  // Resend Verification Email
  // Send new email verification link to user
  // ============================
  async resendVerificationEmail(email: string): Promise<EmailVerificationResponse> {
    return this.request<EmailVerificationResponse>('/api/resend-verification', {
      method: 'POST',
      body: JSON.stringify({ email }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // ============================
  // Forgot Password
  // Initiate password reset process by sending reset email
  // ============================
  async forgotPassword(email: string): Promise<PasswordResetResponse> {
    return this.request<PasswordResetResponse>('/api/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // ============================
  // Reset Password
  // Complete password reset process with new password
  // ============================
  async resetPassword(token: string, newPassword: string, confirmPassword: string): Promise<PasswordResetResponse> {
    return this.request<PasswordResetResponse>('/api/reset-password', {
      method: 'POST',
      body: JSON.stringify({
        token,
        new_password: newPassword,
        confirm_new_password: confirmPassword,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // ============================
  // Preview CSV Import
  // Validate and preview CSV file before importing users
  // ============================
  async previewCsvImport(csvFile: File): Promise<CsvImportPreviewResponse> {
    const url = `${this.baseURL}/api/users/import/preview`;
    const token = this.getToken();
    const headers: Record<string, string> = {};
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const formData = new FormData();
    formData.append('csv_file', csvFile);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body: formData,
      });
      
      if (!response.ok) {
        const errorData: ApiErrorResponse = await response.json().catch(() => ({
          detail: `HTTP ${response.status}: ${response.statusText}`,
        }));
        throw new ApiError(errorData.detail, response.status, errorData);
      }

      return await response.json();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new ApiError(error.message);
      }
      throw new ApiError('An unexpected error occurred');
    }
  }

  // ============================
  // Confirm CSV Import
  // Execute user import from validated CSV data
  // ============================
  async confirmCsvImport(importData: CsvImportRow[]): Promise<CsvImportConfirmResponse> {
    return this.request<CsvImportConfirmResponse>('/api/users/import/confirm', {
      method: 'POST',
      body: JSON.stringify(importData),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  // ============================
  // Export Users
  // Generate downloadable file containing all user data
  // ============================
  async exportUsers(): Promise<Blob> {
    const url = `${this.baseURL}/api/users/export`;
    const token = this.getToken();
    const headers: Record<string, string> = {};
    
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    try {
      const response = await fetch(url, {
        method: 'GET',
        headers,
      });
      
      if (!response.ok) {
        const errorData: ApiErrorResponse = await response.json().catch(() => ({
          detail: `HTTP ${response.status}: ${response.statusText}`,
        }));
        throw new ApiError(errorData.detail, response.status, errorData);
      }

      return await response.blob();
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      if (error instanceof Error) {
        throw new ApiError(error.message);
      }
      throw new ApiError('An unexpected error occurred');
    }
  }

}

// Create and export a singleton instance
export const apiService = new ApiService();

// Export the class for custom instances if needed
export default ApiService;
