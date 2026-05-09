const User = require('../models/User');

// POST /api/auth/login
// Body: { phone }
// If user with this phone exists → return it
// If not → create a new user and return it
// No password, no OTP — just phone = identity
const login = async (req, res) => {
  try {
    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({ message: 'Phone number is required' });
    }

    // Find existing user or create a new one
    let user = await User.findOne({ phone });

    if (!user) {
      user = await User.create({ phone });
    }

    // Return userId and phone to the client
    // Client stores userId in localStorage and sends it with every request
    res.json({ userId: user._id, phone: user.phone });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { login };
