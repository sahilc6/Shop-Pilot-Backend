module.exports = function requireLogin(req, res, next) {
  if (!req.session || !req.session.user) {
    return res.status(401).json({
      success: false,
      message: "Unauthorized",
    });
  }

  // Attach user in a format controllers expect
  req.user = {
    id: req.session.user.userId,
    email: req.session.user.email,
  };

  next();
};
