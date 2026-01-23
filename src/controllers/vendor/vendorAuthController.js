const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const crypto = require("crypto");
const config = require("../../../config/jwt");
const { Vendor, VendorRefreshToken,Otp } = require("../../models");
const sendEmail = require("../../../config/mail");
const { Op } = require("sequelize");


const login = async (req, res) => {
  const vendor = await Vendor.findOne({ where: { email: req.body.email } });
  if (!vendor) return res.status(404).json({ message: "Vendor not found" });

  const match = await bcrypt.compare(req.body.password, vendor.password);
  if (!match) return res.status(401).json({ message: "Invalid password" });

  const accessToken = jwt.sign(
    { id: vendor.id, },
    config.vendorAccessSecret,
    { expiresIn: config.accessExpire }
  );

  const refreshToken = jwt.sign(
    { id: vendor.id, },
    config.refreshSecret,
    { expiresIn: config.refreshExpire }
  );

  await VendorRefreshToken.create({
    token: refreshToken,
    VendorId: vendor.id,
    expiresAt: new Date(Date.now() + 7 * 86400000),
  });

  res.cookie("vendorRefreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
  });

  res.json({ accessToken });
};




const logout = async (req, res) => {
  const token = req.cookies.vendorRefreshToken;
  if (!token) return res.sendStatus(204);

  await VendorRefreshToken.destroy({ where: { token } });
  res.clearCookie("vendorRefreshToken");

  res.json({ message: "Vendor logged out" });
};



const refreshToken = async (req, res) => {
  const token = req.cookies.vendorRefreshToken;
  if (!token) return res.sendStatus(401);

  try {
    const decoded = jwt.verify(token, config.refreshSecret);

    const saved = await VendorRefreshToken.findOne({ where: { token } });
    if (!saved || saved.expiresAt < new Date()) {
      return res.sendStatus(403);
    }

    const accessToken = jwt.sign(
      { id: decoded.id, },
      config.vendorAccessSecret,
      { expiresIn: config.accessExpire }
    );

    res.json({ accessToken });
  } catch {
    res.sendStatus(403);
  }
};



const getByToken = async (req, res) => {
  const vendor = await Vendor.findByPk(req.vendor.id, {
    attributes: { exclude: ["password"] }
  });

  if (!vendor) return res.status(404).json({ message: "Vendor not found" });
  res.json(vendor);
};




const forgotPassword = async (req, res) => {
  const { email } = req.body;

  const vendor = await Vendor.findOne({ where: { email } });
  if (!vendor) return res.sendStatus(200);

  const otp = Math.floor(100000 + Math.random() * 900000).toString();

  await Otp.create({
    email,
    code: otp,
    type: "VENDOR",
    verified:false,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000),
  });

  await sendEmail(
    email,
    "Vendor Password Reset OTP",
    `<h3>Your OTP: ${otp}</h3><p>Valid for 10 minutes</p>`
  );

  res.json({ message: "OTP sent to email" });
};


const resetPassword = async (req, res) => {
  const { email, otp, newPassword } = req.body;

  const record = await Otp.findOne({
    where: {
      email,
      code: otp,
      type: "VENDOR",
      verified: false,
      expiresAt: { [Op.gt]: new Date() },
    },
  });

  if (!record) {
    return res.status(400).json({ message: "Invalid or expired OTP" });
  }

  const hashed = await bcrypt.hash(newPassword, 10);
  await Vendor.update({ password: hashed }, { where: { email } });

  record.verified = true;
  await record.save();

  res.json({ message: "Password reset successful" });
};


module.exports ={
    login,
    logout,
    forgotPassword,resetPassword,getByToken,
    refreshToken
}


