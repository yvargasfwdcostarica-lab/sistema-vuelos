const authRoutes = require("./routes/authRoutes");
const flightRoutes = require("./routes/flightRoutes");
const reservationRoutes = require("./routes/reservationRoutes");
const express = require("express");
const cors = require("cors");

const app = express();

const sequelize = require("./config/db");
require("./models"); // Importa las asociaciones

sequelize.sync({ alter: true })
    .then(() => console.log("Tablas sincronizadas"))
    .catch(err => console.log("Error al sincronizar:", err));

app.use(cors());
app.use(express.json());


app.use(express.json()) // El servidor va a entender JSON


app.use("/api/auth", authRoutes);
app.use("/api/flights", flightRoutes);
app.use("/api/reservations", reservationRoutes);



app.listen(3000, () => {
    console.log('servidor corriendo');
})