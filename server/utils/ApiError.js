/**
 * Custom error class carrying an HTTP status code so the centralized
 * error handler can respond with the correct status without guessing.
 */
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    Error.captureStackTrace(this, this.constructor);
  }
}

export default ApiError;
