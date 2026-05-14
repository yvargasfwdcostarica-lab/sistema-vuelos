const express = require("express");
const router = express.Router();

const verifyToken = require("../middlewares/authMiddleware");
const verifyRole = require("../middlewares/roleMiddleware");

const {
  createFlight,
  getFlights,
  updateFlight,
  deleteFlight
} = require("../controllers/flightController");

router.get("/", getFlights);

router.post(
  "/",
  verifyToken,
  verifyRole("admin"),
  createFlight
);

router.put(
  "/:id",
  verifyToken,
  verifyRole("admin"),
  updateFlight
);

router.delete(
  "/:id",
  verifyToken,
  verifyRole("admin"),
  deleteFlight
);

module.exports = router;