import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"

function AdminDashboard() {
    const [flights, setFlights] = useState([])

    useEffect(() => {
        getFlights()
    }, [])

    const getFlights = async () => {
        try {
            const response = await api.get("/flights?all=true")
            setFlights(response.data)
        } catch (error) {
            console.log(error)
        }
    }

    const deleteFlight = async (id) => {
        if (window.confirm("¿Estás seguro de eliminar este vuelo?")) {
            try {
                await api.delete(`/flights/${id}`)
                setFlights(flights.filter(f => f.id_vuelo !== id))
                alert("Vuelo eliminado")
            } catch (error) {
                alert("Error al eliminar")
            }
        }
    }

    return (
        <div className="container mt-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h1>Panel de Administrador</h1>
                <Link className="btn btn-success px-4" to="/create-flight">
                    + Crear Nuevo Vuelo
                </Link>
            </div>

            <div className="card shadow-sm border-0 rounded-4 overflow-hidden">
                <div className="table-responsive">
                    <table className="table table-hover mb-0">
                        <thead className="table-light">
                            <tr>
                                <th>Origen</th>
                                <th>Destino</th>
                                <th>Clase</th>
                                <th>Fecha de Salida</th>
                                <th>Asientos</th>
                                <th>Precio</th>
                                <th className="text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {flights.map((flight) => (
                                <tr key={flight.id_vuelo}>
                                    <td className="fw-bold text-dark">{flight.origen}</td>
                                    <td className="fw-bold text-dark">{flight.destino}</td>
                                    <td>
                                        <span className={`badge ${
                                            flight.clase === 'Primera Clase' ? 'bg-warning text-dark' : 
                                            flight.clase === 'Ejecutiva' ? 'bg-info text-dark' : 
                                            'bg-light text-muted'
                                        }`}>
                                            {flight.clase}
                                        </span>
                                    </td>
                                    <td>{new Date(flight.fecha_salida).toLocaleString()}</td>
                                    <td>
                                        <span className={`badge ${flight.asientos_disponibles > 0 ? 'bg-info-subtle text-info' : 'bg-danger-subtle text-danger'}`}>
                                            {flight.asientos_disponibles} / {flight.capacidad}
                                        </span>
                                    </td>
                                    <td className="text-success fw-bold">${flight.precio}</td>
                                    <td className="text-center">
                                        <Link 
                                            className="btn btn-outline-warning btn-sm me-2 rounded-pill px-3" 
                                            to={`/edit-flight/${flight.id_vuelo}`}
                                        >
                                            Editar
                                        </Link>
                                        <button 
                                            className="btn btn-outline-danger btn-sm rounded-pill px-3"
                                            onClick={() => deleteFlight(flight.id_vuelo)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {flights.length === 0 && (
                                <tr>
                                    <td colSpan="6" className="text-center py-4 text-muted">
                                        No se encontraron vuelos que coincidan con tu búsqueda.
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

export default AdminDashboard