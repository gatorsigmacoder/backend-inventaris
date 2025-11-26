class ServiceError extends Error {
  public statusCode: number;

  constructor(message: string, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = "ServiceError";
    // Optional: capture stack trace
    Error.captureStackTrace(this, this.constructor);
  }
}
