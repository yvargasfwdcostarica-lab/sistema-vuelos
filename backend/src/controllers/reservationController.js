const {
  Reservation,
  Flight
} = require("../models");

const createReservation = async (req, res) => {

  try {

    const {
      id_vuelo,
      cantidad_asientos = 1
    } = req.body;

    const flight = await Flight.findByPk(id_vuelo);

    if (!flight) {
      return res.status(404).json({
        message: "Vuelo no encontrado"
      });
    }

    if (
      flight.asientos_disponibles <
      cantidad_asientos
    ) {
      return res.status(400).json({
        message: "No hay suficientes asientos"
      });
    }

    const reservation = await Reservation.create({
      id_usuario: req.user.id,
      id_vuelo,
      cantidad_asientos
    });

    flight.asientos_disponibles -= cantidad_asientos;

    await flight.save();

    res.status(201).json(reservation);

  } catch (error) {

    res.status(500).json({
      error: error.message
    });
  }
};

const getReservations = async (req, res) => {
  try {
    const reservations = await Reservation.findAll({
      where: { id_usuario: req.user.id },
      include: [Flight]
    });
    res.json(reservations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const cancelReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const reservation = await Reservation.findOne({
      where: { id_reserva: id, id_usuario: req.user.id, estado: "Activa" }
    });

    if (!reservation) {
      return res.status(404).json({ message: "Reserva activa no encontrada" });
    }

    await reservation.update({ estado: "Cancelada" });
    
    // Devolver los asientos al vuelo
    const flight = await Flight.findByPk(reservation.id_vuelo);
    if (flight) {
      await flight.update({
        asientos_disponibles: flight.asientos_disponibles + reservation.cantidad_asientos
      });
    }

    res.json({ message: "Reserva cancelada con éxito" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createReservation,
  getReservations,
  cancelReservation
};