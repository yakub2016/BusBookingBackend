"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Booking extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Booking.belongsTo(models.User, {
        foreignKey: "UserId",
        as: "user",
      });

      Booking.belongsTo(models.Trip, {
        foreignKey: "TripId",
        as: "trip",
      });
    }
  }
  Booking.init(
    {
      seats: DataTypes.INTEGER,
      status: DataTypes.STRING,
      UserId: DataTypes.INTEGER,
      TripId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Booking",
    },
  );
  return Booking;
};
