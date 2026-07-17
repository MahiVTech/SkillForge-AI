// Centralized error handler. Any route that calls next(err) or throws inside
// an async handler wrapped with asyncHandler() lands here.
function errorHandler(err, req, res, next) {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({
    error: err.message || "Something went wrong on the server.",
  });
}

// Wraps an async route handler so thrown errors/rejected promises reach errorHandler.
function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

module.exports = { errorHandler, asyncHandler };
