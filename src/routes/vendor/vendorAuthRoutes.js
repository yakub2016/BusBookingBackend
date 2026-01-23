const {
  login,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
  getByToken,
} = require("../../controllers/vendor/vendorAuthController");
const vendorAuthMiddleware = require("../../middleware/vendorMiddleware");

const router = require("express").Router();

router.post("/login", login);
router.post("/logout", logout);
router.post("/refresh", refreshToken);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me", vendorAuthMiddleware, getByToken);


module.exports =router;
