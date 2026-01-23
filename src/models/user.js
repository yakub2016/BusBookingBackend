'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class User extends Model {
    static associate(models) {

      // User → Bookings
      User.hasMany(models.Booking, {
        foreignKey: 'UserId',
        as: 'bookings'
      });

      // User → Refresh Tokens
      User.hasMany(models.UserRefreshToken, {
        foreignKey: 'UserId',
        as: 'refreshTokens',
        onDelete: 'CASCADE'
      });
    }
  }

  User.init({
    name: DataTypes.STRING,
    email: DataTypes.STRING,
    password: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'User',
  });

  return User;
};
