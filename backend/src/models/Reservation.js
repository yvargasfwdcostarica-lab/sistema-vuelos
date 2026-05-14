const { DataTypes, Model } = require("sequelize");

const sequelize = require("../config/db");

class Reservation extends Model {}

Reservation.init(
  {
    id_reserva: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    cantidad_asientos: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    estado: {
      type: DataTypes.STRING,
      defaultValue: "Activa"
    }
  },
  {
    sequelize,
    modelName: "Reservation",
    tableName: "reservas",
    timestamps: true
  }
);

module.exports = Reservation;