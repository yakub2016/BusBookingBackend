require('dotenv').config();
module.exports = {
  userAccessSecret: process.env.USER_ACCESS_SECRET,
  vendorAccessSecret: process.env.VENDOR_ACCESS_SECRET,
  refreshSecret: process.env.REFRESH_TOKEN_SECRET,
  accessExpire: process.env.ACCESS_TOKEN_EXPIRE || "15m",
  refreshExpire: process.env.REFRESH_TOKEN_EXPIRE || "7d",
};
