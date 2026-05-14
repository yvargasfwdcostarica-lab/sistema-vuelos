import { useEffect, useState } from "react"
import api from "../services/api"

function Reservations() {
    const [reservations, setReservations] = useState([])

    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getReservations()
    }, [])

    const getReservations = async () => {
        setLoading(true)
        try {
            const response = await api.get("/reservations")
            setReservations(response.data)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const handleCancel = async (id) => {
        if (!window.confirm("¿Estás seguro de que deseas cancelar esta reserva?")) return

        try {
            await api.delete(`/reservations/${id}`)
            getReservations()
        } catch (error) {
            alert(error.response?.data?.message || "Error al cancelar la reserva")
        }
    }

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="fw-bold text-dark">Mis Reservas</h2>
                <button className="btn btn-outline-primary btn-sm" onClick={getReservations}>
                    🔄 Actualizar
                </button>
            </div>

            <div className="card shadow-lg border-0 rounded-4 overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover align-middle mb-0">
                        <thead className="bg-light">
                            <tr>
                                <th className="px-4 py-3">ID Reserva</th>
                                <th className="py-3">Vuelo</th>
                                <th className="py-3 text-center">Asientos</th>
                                <th className="py-3">Fecha de Registro</th>
                                <th className="py-3">Estado</th>
                                <th className="py-3 text-end px-4">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="text-center py-5">
                                        <div className="spinner-border text-primary" role="status"></div>
                                    </td>
                                </tr>
                            ) : (
                                reservations.map((reservation) => (
                                    <tr key={reservation.id_reserva}>
                                        <td className="px-4"><span className="badge bg-light text-dark border">#{reservation.id_reserva}</span></td>
                                        <td>
                                            {reservation.Flight ? (
                                                <div>
                                                    <div className="fw-bold">{reservation.Flight.origen} → {reservation.Flight.destino}</div>
                                                    <small className="text-muted">Salida: {new Date(reservation.Flight.fecha_salida).toLocaleDateString()}</small>
                                                </div>
                                            ) : (
                                                <span className="text-muted italic">Vuelo no disponible</span>
                                            )}
                                        </td>
                                        <td className="text-center">
                                            <span className="fw-bold">{reservation.cantidad_asientos}</span>
                                        </td>
                                        <td>{new Date(reservation.createdAt).toLocaleString()}</td>
                                        <td>
                                            <span className={`badge rounded-pill ${reservation.estado === 'Activa' ? 'bg-success' : 'bg-secondary'} px-3`}>
                                                {reservation.estado}
                                            </span>
                                        </td>
                                        <td className="text-end px-4">
                                            {reservation.estado === 'Activa' && (
                                                <button 
                                                    className="btn btn-sm btn-outline-danger rounded-pill"
                                                    onClick={() => handleCancel(reservation.id_reserva)}
                                                >
                                                    Cancelar
                                                </button>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                            {!loading && reservations.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center py-5 text-muted">
                                        <div className="mb-2 fs-2">📭</div>
                                        Aún no tienes ninguna reserva realizada.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Reservations