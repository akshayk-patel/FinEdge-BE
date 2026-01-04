// Simple in-memory rate limiter

const requests = new Map();

const rateLimiter = (options = {}) => {
  const {
    windowMs = 60000,    // 1 minute window
    maxRequests = 100,   // max requests per window
    message = 'Too many requests, please try again later'
  } = options;

  return (req, res, next) => {
    const key = req.ip || req.connection.remoteAddress;
    const now = Date.now();

    // Get or initialize request tracking for this IP
    if (!requests.has(key)) {
      requests.set(key, { count: 1, startTime: now });
      return next();
    }

    const record = requests.get(key);

    // Reset if window has passed
    if (now - record.startTime > windowMs) {
      requests.set(key, { count: 1, startTime: now });
      return next();
    }

    // Check if limit exceeded
    if (record.count >= maxRequests) {
      return res.status(429).json({
        success: false,
        error: { message }
      });
    }

    // Increment counter
    record.count++;
    next();
  };
};

// Cleanup old entries periodically
setInterval(() => {
  const now = Date.now();
  for (const [key, record] of requests.entries()) {
    if (now - record.startTime > 120000) { // 2 minutes
      requests.delete(key);
    }
  }
}, 60000);

module.exports = rateLimiter;

