const jwt = require("jsonwebtoken");

const sendToken = async (userId) => {
  return await jwt.sign({ userId: userId }, process.env.JWT_SECRET_KEY, {
    expiresIn: `5d`,
  });
};

const sendCookie = async (res, statusCode, token, user, message) => {
  const options = {
    expires: new Date(
      Date.now() + process.env.COOKIE_EXPIRE * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
  };
  res.cookie("token", token, options);
  // If user is admin, return 'admin' field for frontend compatibility
  if (user.role === "Admin") {
    res.status(statusCode).json({
      success: true,
      message,
      admin: user,
      token,
    });
  } else {
    res.status(statusCode).json({
      success: true,
      message,
      user,
      token,
    });
  }
};

module.exports = { sendToken, sendCookie };
