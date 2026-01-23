'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Bus extends Model {
    static associate(models) {

      // Vendor → Bus
      Bus.belongsTo(models.Vendor, {
        foreignKey: 'VendorId',
        as: 'vendor'
      });

      // Bus → Trips
      Bus.hasMany(models.Trip, {
        foreignKey: 'BusId',
        as: 'trips'
      });
    }
  }

  Bus.init({
    busNumber: DataTypes.STRING,
    totalSeats: DataTypes.INTEGER,
    VendorId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Bus',
  });

  return Bus;
};
