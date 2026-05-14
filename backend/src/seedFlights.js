const { Flight } = require("./models");
const sequelize = require("./config/db");

const seed = async () => {
  try {
    await sequelize.sync(); // Asegurar que las tablas existan

    const flights = [
      // Primera Clase
      {
        origen: "Ciudad de México",
        destino: "Tokio",
        fecha_salida: new Date(Date.now() + 86400000 * 5), // +5 días
        fecha_llegada: new Date(Date.now() + 86400000 * 5.5),
        capacidad: 20,
        asientos_disponibles: 20,
        precio: 2500,
        clase: "Primera Clase"
      },
      {
        origen: "Madrid",
        destino: "Dubai",
        fecha_salida: new Date(Date.now() + 86400000 * 7),
        fecha_llegada: new Date(Date.now() + 86400000 * 7.4),
        capacidad: 15,
        asientos_disponibles: 15,
        precio: 3200,
        clase: "Primera Clase"
      },
      // Ejecutiva
      {
        origen: "Nueva York",
        destino: "Londres",
        fecha_salida: new Date(Date.now() + 86400000 * 3),
        fecha_llegada: new Date(Date.now() + 86400000 * 3.3),
        capacidad: 40,
        asientos_disponibles: 40,
        precio: 1200,
        clase: "Ejecutiva"
      },
      {
        origen: "París",
        destino: "Roma",
        fecha_salida: new Date(Date.now() + 86400000 * 2),
        fecha_llegada: new Date(Date.now() + 86400000 * 2.1),
        capacidad: 30,
        asientos_disponibles: 30,
        precio: 850,
        clase: "Ejecutiva"
      },
      // Económica
      {
        origen: "Bogotá",
        destino: "Lima",
        fecha_salida: new Date(Date.now() + 86400000 * 1),
        fecha_llegada: new Date(Date.now() + 86400000 * 1.1),
        capacidad: 150,
        asientos_disponibles: 150,
        precio: 150,
        clase: "Económica"
      },
      {
        origen: "Cancún",
        destino: "Miami",
        fecha_salida: new Date(Date.now() + 86400000 * 4),
        fecha_llegada: new Date(Date.now() + 86400000 * 4.1),
        capacidad: 180,
        asientos_disponibles: 180,
        precio: 200,
        clase: "Económica"
      }
    ];

    for (const flight of flights) {
      await Flight.create(flight);
    }

    console.log("¡Vuelos creados con éxito!");
    process.exit(0);
  } catch (error) {
    console.error("Error al poblar vuelos:", error);
    process.exit(1);
  }
};

seed();
