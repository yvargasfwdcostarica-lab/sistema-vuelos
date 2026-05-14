import { useEffect, useState } from "react"
import api from "../services/api"

function Flights() {
    const [flights, setFlights] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [showModal, setShowModal] = useState(false)
    const [selectedFlight, setSelectedFlight] = useState(null)
    const [reserving, setReserving] = useState(false)
    const [step, setStep] = useState(1) // 1: Confirmacion, 2: Pago, 3: Exito

    useEffect(() => {
        getFlights()
    }, [])

    const getFlights = async () => {
        setLoading(true)
        setError(null)
        try {
            const response = await api.get("/flights")
            if (Array.isArray(response.data)) {
                setFlights(response.data)
            } else {
                setFlights([])
            }
        } catch (err) {
            console.log(err)
            setError("No se pudieron cargar los vuelos. Verifica tu conexión.")
        } finally {
            setLoading(false)
        }
    }

    const handleOpenReserve = (flight) => {
        setSelectedFlight(flight)
        setStep(1)
        setShowModal(true)
    }

    const processReservation = async () => {
        setReserving(true)
        try {
            // Simular verificación de pago (2 segundos)
            await new Promise(resolve => setTimeout(resolve, 2000))

            await api.post("/reservations", {
                id_vuelo: selectedFlight.id_vuelo,
                cantidad_asientos: 1
            })
            
            setStep(3) // Mostrar éxito
            getFlights()
        } catch (error) {
            alert(error.response?.data?.message || "Error al procesar la reserva")
            setShowModal(false)
        } finally {
            setReserving(false)
        }
    }

    const formatDate = (dateString) => {
        if (!dateString) return "Fecha no disponible"
        try {
            // Reemplazar espacio por T para compatibilidad con ISO
            const date = new Date(dateString.replace(" ", "T"))
            return isNaN(date.getTime()) ? "Fecha inválida" : date.toLocaleString()
        } catch (e) {
            return "Error en fecha"
        }
    }

    const flightsByCategory = flights.reduce((acc, flight) => {
        const category = flight.clase || "Económica"
        if (!acc[category]) acc[category] = []
        acc[category].push(flight)
        return acc
    }, {})

    const categories = ["Primera Clase", "Ejecutiva", "Económica"]

    return (
        <div className="container mt-5 pt-4">
            <div className="text-center mb-5 animate__animated animate__fadeIn">
                <span className="badge bg-primary rounded-pill px-3 py-2 mb-3 shadow-sm">BIENVENIDO A AIRSYSTEM</span>
                <h1 className="display-4 fw-bold text-dark">Descubre tu Clase Ideal</h1>
                <p className="lead text-muted">Explora nuestras categorías y reserva tu fecha perfecta en el calendario.</p>
            </div>

            {error && (
                <div className="alert alert-danger text-center shadow-sm rounded-3">
                    {error}
                </div>
            )}

            {loading && !flights.length ? (
                <div className="col-12 text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-3 text-muted">Cargando experiencias de vuelo...</p>
                </div>
            ) : (
                categories.map((cat) => (
                    flightsByCategory[cat] && flightsByCategory[cat].length > 0 && (
                        <div key={cat} className="mb-5">
                            <div className="d-flex align-items-center mb-4">
                                <h2 className="fw-bold mb-0 me-3">{cat}</h2>
                                <div className="flex-grow-1 border-bottom border-2 opacity-25"></div>
                            </div>
                            
                            <div className="row">
                                {flightsByCategory[cat].map((flight) => (
                                    <div className="col-md-4 mb-4" key={flight.id_vuelo}>
                                        <div className={`card h-100 shadow-lg border-0 rounded-4 overflow-hidden transform-hover`}>
                                            <div style={{ height: '200px', overflow: 'hidden', position: 'relative' }}>
                                                <img 
                                                    src={flight.imagen || `https://images.unsplash.com/photo-1436491865332-7a61a109c05c?auto=format&fit=crop&w=800&q=60`} 
                                                    alt={flight.destino}
                                                    className="w-100 h-100 object-fit-cover"
                                                />
                                                <div className={`position-absolute top-0 end-0 m-2 badge ${
                                                    cat === 'Primera Clase' ? 'bg-warning text-dark' : 
                                                    cat === 'Ejecutiva' ? 'bg-info text-dark' : 'bg-primary'
                                                }`}>
                                                    {cat}
                                                </div>
                                            </div>
                                            <div className="card-body p-4">
                                                <div className="d-flex justify-content-between align-items-center mb-3">
                                                    <div className="d-flex align-items-center">
                                                        <div className="bg-light p-2 rounded-3 me-2">
                                                            <span className="fs-4">📅</span>
                                                        </div>
                                                        <div>
                                                            <div className="small text-muted fw-bold">CALENDARIO</div>
                                                            <div className="small fw-bold text-primary">{new Date(flight.fecha_salida).toLocaleDateString('es-ES', { month: 'short', day: 'numeric' })}</div>
                                                        </div>
                                                    </div>
                                                    <span className={`badge ${flight.asientos_disponibles > 0 ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'}`}>
                                                        {flight.asientos_disponibles > 0 ? 'Disponible' : 'Agotado'}
                                                    </span>
                                                </div>
                                                
                                                <h3 className="card-title h4 mb-4 fw-bold">
                                                    {flight.origen} <span className="text-muted mx-2">→</span> {flight.destino}
                                                </h3>
                                                
                                                <div className="mb-4">
                                                    <div className="d-flex align-items-center mb-2">
                                                        <span className="me-2 text-muted">🕒</span>
                                                        <small className="text-muted">Hora: {new Date(flight.fecha_salida).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</small>
                                                    </div>
                                                    <div className="d-flex align-items-center mb-2">
                                                        <span className="me-2 text-muted">💺</span>
                                                        <small className="text-muted">Lugares: <strong>{flight.asientos_disponibles}</strong></small>
                                                    </div>
                                                    <div className="d-flex align-items-center mt-3">
                                                        <span className="h3 mb-0 text-dark fw-bold">${Number(flight.precio).toLocaleString()}</span>
                                                        <span className="ms-2 text-muted small">USD</span>
                                                    </div>
                                                </div>

                                                <button
                                                    className={`btn w-100 py-3 fw-bold rounded-3 shadow-sm ${flight.asientos_disponibles > 0 ? 'btn-dark' : 'btn-secondary disabled'}`}
                                                    onClick={() => flight.asientos_disponibles > 0 && handleOpenReserve(flight)}
                                                    disabled={flight.asientos_disponibles <= 0}
                                                >
                                                    {flight.asientos_disponibles > 0 ? 'RESERVAR FECHA' : 'NO DISPONIBLE'}
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )
                ))
            )}
            
            {!loading && flights.length === 0 && !error && (
                <div className="col-12 text-center py-5">
                    <p className="text-muted h5">No hay vuelos disponibles en este momento.</p>
                </div>
            )}

            {/* MODAL DE RESERVA Y PAGO */}
            {showModal && (
                <div className="modal show d-block" style={{ backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(5px)' }}>
                    <div className="modal-dialog modal-dialog-centered">
                        <div className="modal-content border-0 shadow-lg rounded-4">
                            <div className="modal-header border-0 pb-0">
                                <button type="button" className="btn-close" onClick={() => !reserving && setShowModal(false)}></button>
                            </div>
                            <div className="modal-body p-4 text-center">
                                {step === 1 && (
                                    <div className="animate__animated animate__fadeIn">
                                        <div className="fs-1 mb-3">🎫</div>
                                        <h3 className="fw-bold mb-3">Confirmar Reserva</h3>
                                        <p className="text-muted">Estás a punto de reservar tu vuelo de <strong>{selectedFlight?.origen}</strong> hacia <strong>{selectedFlight?.destino}</strong>.</p>
                                        <div className="bg-light p-3 rounded-3 mb-4 text-start">
                                            <div className="d-flex justify-content-between mb-2">
                                                <span>Clase:</span>
                                                <span className="fw-bold">{selectedFlight?.clase}</span>
                                            </div>
                                            <div className="d-flex justify-content-between">
                                                <span>Total a pagar:</span>
                                                <span className="fw-bold text-success h4 mb-0">${selectedFlight?.precio} USD</span>
                                            </div>
                                        </div>
                                        <button className="btn btn-primary w-100 py-3 fw-bold rounded-3" onClick={() => setStep(2)}>
                                            Ir al Pago
                                        </button>
                                    </div>
                                )}

                                {step === 2 && (
                                    <div className="animate__animated animate__fadeIn">
                                        <div className="fs-1 mb-3">💳</div>
                                        <h3 className="fw-bold mb-3">Método de Pago</h3>
                                        <form onSubmit={(e) => { e.preventDefault(); processReservation(); }}>
                                            <div className="mb-3 text-start">
                                                <label className="form-label small fw-bold">Número de Tarjeta</label>
                                                <input type="text" className="form-control form-control-lg" placeholder="XXXX XXXX XXXX XXXX" required />
                                            </div>
                                            <div className="row mb-4">
                                                <div className="col-6 text-start">
                                                    <label className="form-label small fw-bold">Expiración</label>
                                                    <input type="text" className="form-control" placeholder="MM/YY" required />
                                                </div>
                                                <div className="col-6 text-start">
                                                    <label className="form-label small fw-bold">CVC</label>
                                                    <input type="text" className="form-control" placeholder="123" required />
                                                </div>
                                            </div>
                                            <button className="btn btn-success w-100 py-3 fw-bold rounded-3 shadow-sm" type="submit" disabled={reserving}>
                                                {reserving ? (
                                                    <>
                                                        <span className="spinner-border spinner-border-sm me-2"></span>
                                                        Verificando Pago...
                                                    </>
                                                ) : `Pagar $${selectedFlight?.precio} USD`}
                                            </button>
                                        </form>
                                    </div>
                                )}

                                {step === 3 && (
                                    <div className="animate__animated animate__bounceIn">
                                        <div className="fs-1 mb-3">✅</div>
                                        <h3 className="fw-bold mb-3">¡Reserva Exitosa!</h3>
                                        <p className="text-muted">Tu pago ha sido verificado. Hemos enviado los detalles de tu vuelo #{selectedFlight?.id_vuelo} a tu correo electrónico.</p>
                                        <button className="btn btn-dark w-100 py-3 fw-bold rounded-3" onClick={() => setShowModal(false)}>
                                            Cerrar
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
            
            <style>{`
                .transform-hover {
                    transition: transform 0.3s ease;
                }
                .transform-hover:hover {
                    transform: translateY(-10px);
                }
                @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
                .animate__fadeIn { animation: fadeIn 0.5s ease; }
            `}</style>
        </div>
    )
}

export default Flights