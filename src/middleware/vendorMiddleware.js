const jwt = require("jsonwebtoken");
const config = require("../../config/jwt");

 const vendorAuthMiddleware= async(req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader?.startsWith("Bearer ")) {
      return res.status(401).json({ message: "Authorization token missing" });
    }

    const token = authHeader.split(" ")[1];
    req.vendor = jwt.verify(token, config.vendorAccessSecret);
    next();
  } catch {
    res.status(403).json({ message: "Invalid or expired token" });
  }
};


module.exports=vendorAuthMiddleware;