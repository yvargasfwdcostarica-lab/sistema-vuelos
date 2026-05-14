const { DataTypes, Model } = require("sequelize");

const bcrypt = require("bcryptjs");

const sequelize = require("../config/db");

class User extends Model {}

User.init(
  {
    id_usuario: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },

    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },

    correo: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },

    password: {
      type: DataTypes.STRING,
      allowNull: false
    },

    rol: {
      type: DataTypes.ENUM("admin", "cliente"),
      defaultValue: "cliente"
    }
  },
  {
    sequelize,
    modelName: "User",
    tableName: "usuarios",
    timestamps: true,

    hooks: {
      beforeCreate: async (user) => {
        const salt = await bcrypt.genSalt(10);
        user.password = await bcrypt.hash(user.password, salt);
      }
    }
  }
);

module.exports = User;