import { useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import api from "../services/api"

function EditFlight() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [form, setForm] = useState({
        origen: "",
        destino: "",
        fecha_salida: "",
        fecha_llegada: "",
        capacidad: "",
        precio: "",
        clase: "",
        imagen: ""
    })

    useEffect(() => {
        const fetchFlight = async () => {
            try {
                const response = await api.get("/flights")
                const flight = response.data.find(f => f.id_vuelo === parseInt(id))
                if (flight) {
                    // Formatear fechas para datetime-local
                    const formatDate = (dateStr) => {
                        const date = new Date(dateStr)
                        return date.toISOString().slice(0, 16)
                    }
                    setForm({
                        ...flight,
                        fecha_salida: formatDate(flight.fecha_salida),
                        fecha_llegada: formatDate(flight.fecha_llegada)
                    })
                }
            } catch (error) {
                console.log(error)
            }
        }
        fetchFlight()
    }, [id])

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        try {
            await api.put(`/flights/${id}`, form)
            alert("Vuelo actualizado con éxito")
            navigate("/admin")
        } catch (error) {
            alert("Error al actualizar el vuelo")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card p-4">
                        <h2 className="mb-4">Editar Vuelo</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Origen</label>
                                <input
                                    type="text"
                                    name="origen"
                                    value={form.origen}
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Destino</label>
                                <input
                                    type="text"
                                    name="destino"
                                    value={form.destino}
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Imagen URL</label>
                                <input
                                    type="text"
                                    name="imagen"
                                    value={form.imagen}
                                    className="form-control"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Fecha Salida</label>
                                <input
                                    type="datetime-local"
                                    name="fecha_salida"
                                    value={form.fecha_salida}
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Fecha Llegada</label>
                                <input
                                    type="datetime-local"
                                    name="fecha_llegada"
                                    value={form.fecha_llegada}
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Clase de Vuelo</label>
                                <select 
                                    name="clase" 
                                    className="form-select" 
                                    value={form.clase}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="Económica">Económica (Baja)</option>
                                    <option value="Ejecutiva">Ejecutiva</option>
                                    <option value="Primera Clase">Primera Clase</option>
                                </select>
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Capacidad</label>
                                <input
                                    type="number"
                                    name="capacidad"
                                    value={form.capacidad}
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Precio</label>
                                <input
                                    type="number"
                                    name="precio"
                                    value={form.precio}
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-primary w-100">
                                    Guardar Cambios
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary w-100"
                                    onClick={() => navigate("/admin")}
                                >
                                    Cancelar
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default EditFlight
