// ============================
// API Error Class
// Custom error class for handling API-related errors with status codes and details
// ============================
export class ApiError extends Error {
  public status?: number;
  public details?: unknown;

  constructor(message: string, status?: number, details?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.details = details;
  }
}

// ============================
// Handle API Error
// Convert various error types into user-friendly error messages
// ============================
export function handleApiError(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  if (typeof error === 'string') {
    return error;
  }
  
  return 'An unexpected error occurred. Please try again.';
}

// ============================
// Extract Error Message
// Parse error objects to extract meaningful error messages from API responses
// ============================
export function extractErrorMessage(error: unknown): string {
  if (error && typeof error === 'object' && 'response' in error) {
    const response = (error as { response: { data: { detail?: string } } }).response;
    if (response?.data?.detail) {
      return response.data.detail;
    }
  }
  
  if (error && typeof error === 'object' && 'detail' in error) {
    const detail = (error as { detail: string }).detail;
    if (typeof detail === 'string') {
      return detail;
    }
  }
  
  if (error instanceof Error) {
    return error.message;
  }
  
  return 'An error occurred. Please try again.';
}
