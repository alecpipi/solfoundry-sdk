/**
 * Error handling utilities
 * @module utils
 */

/**
 * Custom error class for SolFoundry SDK
 */
export class SolFoundryError extends Error {
  /** HTTP status code */
  public readonly statusCode?: number;
  
  /** Additional error data */
  public readonly data?: unknown;

  /**
   * Creates a new SolFoundryError
   * @param message - Error message
   * @param statusCode - HTTP status code
   * @param data - Additional error data
   */
  constructor(message: string, statusCode?: number, data?: unknown) {
    super(message);
    this.name = 'SolFoundryError';
    this.statusCode = statusCode;
    this.data = data;
    
    // Maintains proper stack trace for where our error was thrown
    if (Error.captureStackTrace) {
      Error.captureStackTrace(this, SolFoundryError);
    }
  }

  /**
   * Checks if this is an authentication error
   * @returns True if status code is 401
   */
  public isAuthError(): boolean {
    return this.statusCode === 401;
  }

  /**
   * Checks if this is a not found error
   * @returns True if status code is 404
   */
  public isNotFoundError(): boolean {
    return this.statusCode === 404;
  }

  /**
   * Checks if this is a validation error
   * @returns True if status code is 422
   */
  public isValidationError(): boolean {
    return this.statusCode === 422;
  }

  /**
   * Checks if this is a rate limit error
   * @returns True if status code is 429
   */
  public isRateLimitError(): boolean {
    return this.statusCode === 429;
  }

  /**
   * Checks if this is a server error
   * @returns True if status code is >= 500
   */
  public isServerError(): boolean {
    return this.statusCode !== undefined && this.statusCode >= 500;
  }
}

/**
 * Error codes enumeration
 */
export enum ErrorCode {
  /** Invalid request parameters */
  INVALID_PARAMS = 'INVALID_PARAMS',
  /** Authentication required */
  UNAUTHENTICATED = 'UNAUTHENTICATED',
  /** Insufficient permissions */
  UNAUTHORIZED = 'UNAUTHORIZED',
  /** Resource not found */
  NOT_FOUND = 'NOT_FOUND',
  /** Resource already exists */
  ALREADY_EXISTS = 'ALREADY_EXISTS',
  /** Rate limit exceeded */
  RATE_LIMITED = 'RATE_LIMITED',
  /** Internal server error */
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  /** Service unavailable */
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  /** Network error */
  NETWORK_ERROR = 'NETWORK_ERROR',
  /** Timeout error */
  TIMEOUT = 'TIMEOUT'
}
