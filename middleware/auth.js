// const jwt = require('jsonwebtoken');

// module.exports = (req, res, next) => {
//   const bearerHeader = req.headers.authorization;

//   // Check if authorization header exists and follows "Bearer <token>"
//   if (!bearerHeader || !bearerHeader.startsWith('Bearer ')) {
//     return res.status(401).json({ message: 'Access token missing or malformed' });
//   }

//   const token = bearerHeader.split(' ')[1];

//   try {
//     // Verify token
//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Attach user ID to request object
//     req.userId = decoded.id;

//     next(); // Proceed to next middleware or route handler
//   } catch (error) {
//     console.error('JWT verification failed:', error.message);
//     res.status(401).json({ message: 'Invalid or expired token' });
//   }
// };
const jwt = require('jsonwebtoken');

// Middleware to protect routes with JWT authentication
module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  // Check for presence and format of the Authorization header
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access token missing or malformed' });
  }

  const token = authHeader.split(' ')[1];

  try {
    // Verify the token using your secret key
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach user ID to request object for downstream use
    req.userId = decoded.id;

    next(); // Allow request to proceed
  } catch (error) {
    console.error('JWT verification failed:', error.message);
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};

