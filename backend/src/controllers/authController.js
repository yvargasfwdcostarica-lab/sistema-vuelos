const { User } = require("../models");

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");
require("dotenv").config();

const register = async (req, res) => {

  try {

    const { nombre, correo, password } = req.body;

    const existUser = await User.findOne({
      where: { correo }
    });

    if (existUser) {
      return res.status(400).json({
        message: "El correo ya existe"
      });
    }

    const user = await User.create({
      nombre,
      correo,
      password
    });

    res.status(201).json({
      message: "Usuario registrado",
      user
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

const login = async (req, res) => {

  try {

    const { correo, password } = req.body;

    const user = await User.findOne({
      where: { correo }
    });

    if (!user) {
      return res.status(404).json({
        message: "Usuario no encontrado"
      });
    }

    const validPassword = await bcrypt.compare(
      password,
      user.password
    );

    if (!validPassword) {
      return res.status(401).json({
        message: "Contraseña incorrecta"
      });
    }

    const token = jwt.sign(
      {
        id: user.id_usuario,
        rol: user.rol
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d"
      }
    );

    res.json({
      message: "Login exitoso",
      token,
      user
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  register,
  login
};