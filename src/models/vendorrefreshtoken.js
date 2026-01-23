'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class VendorRefreshToken extends Model {
    static associate(models) {

      // RefreshToken → Vendor
      VendorRefreshToken.belongsTo(models.Vendor, {
        foreignKey: 'VendorId',
        as: 'vendor'
      });
    }
  }

  VendorRefreshToken.init({
    token: DataTypes.TEXT,
    expiresAt: DataTypes.DATE,
    VendorId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'VendorRefreshToken',
  });

  return VendorRefreshToken;
};
