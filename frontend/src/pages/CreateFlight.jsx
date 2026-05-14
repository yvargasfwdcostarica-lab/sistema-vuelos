import { useState } from "react"
import { useNavigate } from "react-router-dom"
import api from "../services/api"

function CreateFlight() {
    const navigate = useNavigate()
    const [form, setForm] = useState({
        origen: "",
        destino: "",
        fecha_salida: "",
        fecha_llegada: "",
        capacidad: "",
        precio: "",
        clase: "Económica",
        imagen: ""
    })

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {
            await api.post("/flights", form)
            alert("¡Vuelo creado con éxito!")
            navigate("/admin")
        } catch (error) {
            alert(error.response?.data?.error || "Error al crear el vuelo")
        }
    }

    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-6">
                    <div className="card p-4 shadow">
                        <h2 className="mb-4 text-center">Registrar Nuevo Vuelo</h2>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label">Origen</label>
                                <input
                                    type="text"
                                    name="origen"
                                    placeholder="Ej: Ciudad de México"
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
                                    placeholder="Ej: Madrid"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Imagen URL (Opcional)</label>
                                <input
                                    type="text"
                                    name="imagen"
                                    placeholder="https://ejemplo.com/imagen.jpg"
                                    className="form-control"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Fecha y Hora de Salida</label>
                                <input
                                    type="datetime-local"
                                    name="fecha_salida"
                                    className="form-control"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label">Fecha y Hora de Llegada</label>
                                <input
                                    type="datetime-local"
                                    name="fecha_llegada"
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

                            <div className="row">
                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Capacidad (Asientos)</label>
                                    <input
                                        type="number"
                                        name="capacidad"
                                        placeholder="0"
                                        className="form-control"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="col-md-6 mb-3">
                                    <label className="form-label">Precio ($)</label>
                                    <input
                                        type="number"
                                        name="precio"
                                        placeholder="0.00"
                                        className="form-control"
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <button className="btn btn-success w-100 py-2 fw-bold">
                                Crear Vuelo
                            </button>
                            
                            <button 
                                type="button" 
                                className="btn btn-outline-secondary w-100 mt-2"
                                onClick={() => navigate("/admin")}
                            >
                                Cancelar
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default CreateFlight