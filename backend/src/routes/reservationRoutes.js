const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/authMiddleware");

const {
  createReservation,
  getReservations,
  cancelReservation
} = require("../controllers/reservationController");

router.post(
  "/",
  verifyToken,
  createReservation
);

router.get(
  "/",
  verifyToken,
  getReservations
);

router.delete(
  "/:id",
  verifyToken,
  cancelReservation
);

module.exports = router;