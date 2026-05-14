const {
  createFlight,
  getFlights,
  updateFlight,
  deleteFlight
} = require("../../../controllers/flightController");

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

describe("Flight Controller", () => {

  let req;
  let res;

  beforeEach(() => {

    req = {
      body: {},
      params: {},
      query: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };

    jest.clearAllMocks();
  });

  // ======================================
  // CREATE FLIGHT
  // ======================================

  describe("createFlight", () => {

    test("Debe crear un vuelo correctamente", async () => {

      req.body = {
        origen: "Costa Rica",
        destino: "México",
        capacidad: 100
      };

      Flight.create.mockResolvedValue({
        id_vuelo: 1,
        ...req.body
      });

      await createFlight(req, res);

      expect(Flight.create).toHaveBeenCalled();

      expect(res.status).toHaveBeenCalledWith(201);
    });

  });

  // ======================================
  // GET FLIGHTS
  // ======================================

  describe("getFlights", () => {

    test("Debe obtener vuelos", async () => {

      Flight.findAll.mockResolvedValue([
        { id_vuelo: 1 }
      ]);

      await getFlights(req, res);

      expect(Flight.findAll).toHaveBeenCalled();

      expect(res.json).toHaveBeenCalled();
    });

  });

  // ======================================
  // UPDATE FLIGHT
  // ======================================

  describe("updateFlight", () => {

    test("Debe actualizar vuelo", async () => {

      req.params.id = 1;

      Flight.update.mockResolvedValue([1]);

      await updateFlight(req, res);

      expect(Flight.update).toHaveBeenCalled();

      expect(res.json).toHaveBeenCalledWith({
        message: "Vuelo actualizado"
      });
    });

  });

  // ======================================
  // DELETE FLIGHT
  // ======================================

  describe("deleteFlight", () => {

    test("Debe eliminar vuelo", async () => {

      req.params.id = 1;

      Flight.destroy.mockResolvedValue(1);

      await deleteFlight(req, res);

      expect(Flight.destroy).toHaveBeenCalled();

      expect(res.json).toHaveBeenCalledWith({
        message: "Vuelo eliminado"
      });
    });

  });

});