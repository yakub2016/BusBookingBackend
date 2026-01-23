const {
  login,
  logout,
  refreshToken,
  forgotPassword,
  resetPassword,
  getByToken,
  register,
} = require("../../controllers/user/userAuthController");
const userAuthMiddleware = require("../../middleware/userMiddleware");

const router = require("express").Router();

router.post("/login", login);
router.post("/register",register);
router.post("/logout", logout);
router.post("/refresh", refreshToken);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
router.get("/me",userAuthMiddleware ,getByToken);


module.exports =router;
