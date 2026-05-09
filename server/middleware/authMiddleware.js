const User = require('../models/User');

// This middleware runs before any protected route (all note routes)
// It reads the x-user-id header sent by the client
// and looks up the user in the database
// If valid, attaches the user to req.user so controllers can use it
const protect = async (req, res, next) => {
  try {
    const userId = req.headers['x-user-id'];

    if (!userId) {
      return res.status(401).json({ message: 'Not authorized — no user ID provided' });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(401).json({ message: 'Not authorized — user not found' });
    }

    // Attach user to request so controllers can access req.user
    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Not authorized — invalid user ID' });
  }
};

module.exports = { protect };
