'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class UserRefreshToken extends Model {
    static associate(models) {

      // RefreshToken → User
      UserRefreshToken.belongsTo(models.User, {
        foreignKey: 'UserId',
        as: 'user'
      });
    }
  }

  UserRefreshToken.init({
    token: DataTypes.TEXT,
    expiresAt: DataTypes.DATE,
    UserId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'UserRefreshToken',
  });

  return UserRefreshToken;
};
