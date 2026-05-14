const { Flight } = require("../models");
const { Op } = require("sequelize");

const createFlight = async (req, res) => {
  try {
    const flightData = {
      ...req.body,
      asientos_disponibles: req.body.asientos_disponibles || req.body.capacidad
    };
    const flight = await Flight.create(flightData);
    res.status(201).json(flight);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const sequelize = require("../config/db");

const getFlights = async (req, res) => {
  try {
    const { all } = req.query;
    const { Op } = require("sequelize");
    
    // Filtro base: Solo vuelos disponibles y futuros, a menos que sea Admin
    let where = {};
    if (all !== "true") {
      where = {
        asientos_disponibles: { [Op.gt]: 0 },
        fecha_salida: { [Op.gt]: new Date() }
      };
    }

    const flights = await Flight.findAll({ 
      where,
      order: [['fecha_salida', 'ASC']]
    });
    res.json(flights);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const updateFlight = async (req, res) => {

  try {

    const { id } = req.params;

    await Flight.update(req.body, {
      where: { id_vuelo: id }
    });

    res.json({
      message: "Vuelo actualizado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

const deleteFlight = async (req, res) => {

  try {

    const { id } = req.params;

    await Flight.destroy({
      where: { id_vuelo: id }
    });

    res.json({
      message: "Vuelo eliminado"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  createFlight,
  getFlights,
  updateFlight,
  deleteFlight
};