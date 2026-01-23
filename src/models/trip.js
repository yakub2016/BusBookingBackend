"use strict";
const { Model } = require("sequelize");
module.exports = (sequelize, DataTypes) => {
  class Trip extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      Trip.belongsTo(models.Bus, {
        foreignKey: "BusId",
        as: "bus",
      });

      Trip.hasMany(models.Booking, {
        foreignKey: "TripId",
        as: "bookings",
      });
    }
  }
  Trip.init(
    {
      from: DataTypes.STRING,
      to: DataTypes.STRING,
      startDate: DataTypes.DATE,
      price: DataTypes.INTEGER,
      BusId: DataTypes.INTEGER,
    },
    {
      sequelize,
      modelName: "Trip",
    },
  );
  return Trip;
};
