const mongoose = require('mongoose');

// Simple user model — only stores a phone number
// No passwords. When you login with a phone, we either find or create the user.
const userSchema = new mongoose.Schema(
  {
    phone: {
      type: String,
      required: true,
      unique: true, // One account per phone number
      trim: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);
