const request = require("supertest");
const express = require("express");

const flightRoutes = require("../../../routes/flightRoutes");

const { Flight } = require("../../../models");

// ==============================
// MOCK MODELS
// ==============================

jest.mock("../../../models", () => ({
  Flight: {
    create: jest.fn(),
    findAll: jest.fn(),
    update: jest.fn(),
    destroy: jest.fn()
  }
}));

// ==============================
// MOCK MIDDLEWARES
// ==============================

jest.mock("../../../middlewares/authMiddleware", () =>
  jest.fn((req, res, next) => {

    req.user = {
      id: 1,
      role: "admin"
    };

    next();
  })
);

jest.mock("../../../middlewares/roleMiddleware", () =>
  jest.fn(() => (req, res, next) => next())
);

// ==============================
// EXPRESS APP
// ==============================

const app = express();

app.use(express.json());

app.use("/flights", flightRoutes);

// ==============================
// TESTS
// ==============================

describe("Flight Routes", () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ==========================
  // GET
  // ==========================

  test("GET /flights", async () => {

    Flight.findAll.mockResolvedValue([
      { id_vuelo: 1 }
    ]);

    const response = await request(app)
      .get("/flights");

    expect(response.statusCode).toBe(200);
  });

  // ==========================
  // POST
  // ==========================

  test("POST /flights", async () => {

    Flight.create.mockResolvedValue({
      id_vuelo: 1
    });

    const response = await request(app)
      .post("/flights")
      .send({
        origen: "Costa Rica",
        destino: "USA",
        capacidad: 50
      });

    expect(response.statusCode).toBe(201);
  });

  // ==========================
  // PUT
  // ==========================

  test("PUT /flights/:id", async () => {

    Flight.update.mockResolvedValue([1]);

    const response = await request(app)
      .put("/flights/1")
      .send({
        destino: "Argentina"
      });

    expect(response.statusCode).toBe(200);
  });

  // ==========================
  // DELETE
  // ==========================

  test("DELETE /flights/:id", async () => {

    Flight.destroy.mockResolvedValue(1);

    const response = await request(app)
      .delete("/flights/1");

    expect(response.statusCode).toBe(200);
  });

});