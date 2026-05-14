const { DataTypes, Model } = require("sequelize");

const sequelize = require("../config/db");

class Flight extends Model {}

Flight.init(
  {
    id_vuelo: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    origen: {
      type: DataTypes.STRING,
      allowNull: false
    },

    destino: {
      type: DataTypes.STRING,
      allowNull: false
    },

    fecha_salida: {
      type: DataTypes.DATE,
      allowNull: false
    },

    fecha_llegada: {
      type: DataTypes.DATE,
      allowNull: false
    },

    capacidad: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    
    clase: {
      type: DataTypes.ENUM("Primera Clase", "Ejecutiva", "Económica"),
      defaultValue: "Económica"
    },

    imagen: {
      type: DataTypes.STRING,
      allowNull: true
    },
    
    asientos_disponibles: {
      type: DataTypes.INTEGER,
      allowNull: false
    },

    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },

    estado: {
      type: DataTypes.STRING,
      defaultValue: "Disponible"
    }
  },
  {
    sequelize,
    modelName: "Flight",
    tableName: "vuelos",
    timestamps: true
  }
);

module.exports = Flight;