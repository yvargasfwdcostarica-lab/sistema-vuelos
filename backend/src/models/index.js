const User = require("./User");

const Flight = require("./Flight");

const Reservation = require("./Reservation");

User.hasMany(Reservation, {
  foreignKey: "id_usuario"
});

Reservation.belongsTo(User, {
  foreignKey: "id_usuario"
});

Flight.hasMany(Reservation, {
  foreignKey: "id_vuelo"
});

Reservation.belongsTo(Flight, {
  foreignKey: "id_vuelo"
});

module.exports = {
  User,
  Flight,
  Reservation
};