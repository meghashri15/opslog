const User = require("../models/User");
const generateToken = require("../utils/generateToken");
const {
  validateRegisterInput,
  validateLoginInput,
} = require("../utils/validators");

// Builds the same response shape for register and login
const sendAuthResponse = (res, statusCode, user) => {
  res.status(statusCode).json({
    success: true,
    data: {
      token: generateToken(user._id),
      user: { id: user._id, name: user.name, email: user.email },
    },
  });
};

// POST /api/auth/register
const register = async (req, res) => {
  const errorMessage = validateRegisterInput(req.body);
  if (errorMessage) {
    return res.status(400).json({ success: false, message: errorMessage });
  }

  const { name, email, password } = req.body;

  const existingUser = await User.findOne({
    email: email.trim().toLowerCase(),
  });
  if (existingUser) {
    return res
      .status(409)
      .json({ success: false, message: "Email is already registered" });
  }

  const user = await User.create({ name, email, password });
  sendAuthResponse(res, 201, user);
};

// POST /api/auth/login
const login = async (req, res) => {
  const errorMessage = validateLoginInput(req.body);
  if (errorMessage) {
    return res.status(400).json({ success: false, message: errorMessage });
  }

  const { email, password } = req.body;

  const user = await User.findOne({
    email: email.trim().toLowerCase(),
  }).select("+password");

  const passwordMatches = user && (await user.comparePassword(password));
  if (!passwordMatches) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid email or password" });
  }

  sendAuthResponse(res, 200, user);
};
// GET /api/auth/me  (protected)
const getMe = async (req, res) => {
  res.status(200).json({
    success: true,
    data: {
      user: { id: req.user._id, name: req.user.name, email: req.user.email },
    },
  });
};
module.exports = { register, login, getMe };
