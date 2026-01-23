const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const { Op } = require("sequelize");
const config = require("../../../config/jwt");
const sendEmail = require("../../../config/mail");
const { User, UserRefreshToken, Otp } = require("../../models");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const exists = await User.findOne({ where: { email } });
    if (exists) {
      return res.status(409).json({ message: "Email already exists" });
    }

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ email, password: hashed });

    res.status(201).json({
      message: "User registered successfully",
      userId: user.id,
    });
  } catch (err) {
    res.status(500).json({ message: "Registration failed" });
  }
};

const login = async (req, res,next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: "Invalid password" });
    }

    // access token
    const accessToken = jwt.sign(
      { id: user.id, },
      config.userAccessSecret,
      { expiresIn: config.accessExpire }
    );

    // refresh token
    const refreshToken = jwt.sign(
      { id: user.id, },
      config.refreshSecret,
      { expiresIn: config.refreshExpire }
    );

    await UserRefreshToken.create({
      token: refreshToken,
      UserId: user.id,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    });

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      sameSite: "strict",
    });

    res.json({ accessToken });
  } catch (err) {
    next(err)
  }
};

const getByToken = async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id, {
      attributes: { exclude: ["password"] },
    });

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch user" });
  }
};

const logout = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (!token) return res.sendStatus(204);

    await UserRefreshToken.destroy({ where: { token } });
    res.clearCookie("refreshToken");

    res.json({ message: "Logged out successfully" });
  } catch (err) {
    res.status(500).json({ message: "Logout failed" });
  }
};


const refreshToken = async (req, res) => {
  const token = req.cookies.userRefreshToken;
  if (!token) return res.status(401);

  try {
    const decoded = jwt.verify(token, config.refreshSecret);

    const saved = await UserRefreshToken.findOne({ where: { token } });
    if (!saved || saved.expiresAt < new Date()) {
      return res.status(403);
    }

    const accessToken = jwt.sign(
      { id: decoded.id },
      config.userAccessSecret,
      { expiresIn: config.accessExpire }
    );

    res.json({ accessToken });
  } catch {
    res.status(403);
  }
};



const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ where: { email } });
    if(!user){
        res.status(400).json({message:"user not found"})
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();

    await Otp.create({
      email,
      code: otp,
      type: "USER",
      verified: false,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000),
    });

    await sendEmail(
      email,
      "Password Reset OTP",
      `<h3>Your OTP: ${otp}</h3><p>Valid for 10 minutes</p>`
    );

    res.json({ message: "OTP sent to email" });
  } catch (err) {
    res.status(500).json({ message: "Failed to send OTP" });
  }
};






const resetPassword = async (req, res,next) => {
  try {
    const { email, otp, newPassword } = req.body;

    const record = await Otp.findOne({
      where: {
        email,
        code: otp,
        type: "USER",
        verified: false,
        expiresAt: { [Op.gt]: new Date() },
      },
    });

    if (!record) {
      return res.status(400).json({ message: "Invalid or expired OTP" });
    }

    const hashed = await bcrypt.hash(newPassword, 10);
    await User.update({ password: hashed }, { where: { email } });

    record.verified = true;
    await record.save();

    res.json({ message: "Password reset successful" });
  } catch (err) {
    next(err)
  }
};




module.exports={
    login,
    logout,
    forgotPassword,resetPassword,
    register,
    getByToken,
    refreshToken

    
}


