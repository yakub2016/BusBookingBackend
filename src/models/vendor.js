'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Vendor extends Model {
    static associate(models) {

      // Vendor → Buses
      Vendor.hasMany(models.Bus, {
        foreignKey: 'VendorId',
        as: 'buses'
      });

      // Vendor → Refresh Tokens
      Vendor.hasMany(models.VendorRefreshToken, {
        foreignKey: 'VendorId',
        as: 'refreshTokens',
        onDelete: 'CASCADE'
      });
    }
  }

  Vendor.init({
    companyName: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Vendor',
  });

  return Vendor;
};
