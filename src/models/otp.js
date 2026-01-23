"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Otp extends Model {}
  Otp.init(
    {
      email: DataTypes.STRING,
      code: DataTypes.STRING,
      type: { type: DataTypes.ENUM("USER", "VENDOR") },
      expiresAt: DataTypes.DATE,
      verified: { type: DataTypes.BOOLEAN, defaultValue: false },
    },
    { sequelize, modelName: "Otp" },
  );
  return Otp;
};
