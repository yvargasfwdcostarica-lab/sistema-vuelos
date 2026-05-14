import { useState } from "react"
import api from "../services/api"
import { useNavigate, Link } from "react-router-dom"

function Register() {
    const [formData, setFormData] = useState({
        nombre: "",
        correo: "",
        password: "",
        confirmPassword: ""
    })
    const [status, setStatus] = useState({ type: "", message: "" })
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
        // Limpiar mensaje al escribir
        if (status.message) setStatus({ type: "", message: "" })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()

        if (formData.password !== formData.confirmPassword) {
            return setStatus({ type: "danger", message: "⚠️ Las contraseñas no coinciden" })
        }

        if (formData.password.length < 6) {
            return setStatus({ type: "warning", message: "🔑 La contraseña debe tener al menos 6 caracteres" })
        }

        setLoading(true)
        setStatus({ type: "info", message: "Procesando tu registro..." })

        try {
            await api.post("/auth/register", {
                nombre: formData.nombre,
                correo: formData.correo,
                password: formData.password
            })

            setStatus({ type: "success", message: "✨ ¡Registro exitoso! Redirigiendo..." })
            
            setTimeout(() => {
                navigate("/login")
            }, 2000)

        } catch (error) {
            setStatus({ 
                type: "danger", 
                message: error.response?.data?.message || "❌ Error al conectar con el servidor" 
            })
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="container mt-5">
            <style>{`
                .register-card {
                    background: rgba(255, 255, 255, 0.95);
                    backdrop-filter: blur(10px);
                    transition: all 0.3s ease;
                }
                .status-message {
                    animation: slideDown 0.4s ease-out;
                }
                @keyframes slideDown {
                    from { opacity: 0; transform: translateY(-10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="row justify-content-center">
                <div className="col-md-5">
                    <div className="card shadow-lg border-0 rounded-4 p-4 register-card">
                        <div className="text-center mb-4">
                            <div className="h1 text-primary mb-2">🛫</div>
                            <h2 className="fw-bold text-dark">Únete a AirSystem</h2>
                            <p className="text-muted">Crea tu cuenta en segundos</p>
                        </div>

                        {status.message && (
                            <div className={`alert alert-${status.type} border-0 rounded-3 status-message mb-4 shadow-sm d-flex align-items-center`}>
                                {status.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">Nombre Completo</label>
                                <input
                                    type="text"
                                    name="nombre"
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="Ej: Juan Pérez"
                                    value={formData.nombre}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">Correo Electrónico</label>
                                <input
                                    type="email"
                                    name="correo"
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="correo@ejemplo.com"
                                    value={formData.correo}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">Contraseña</label>
                                <input
                                    type="password"
                                    name="password"
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="Mínimo 6 caracteres"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label small fw-bold text-muted">Confirmar Contraseña</label>
                                <input
                                    type="password"
                                    name="confirmPassword"
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="Repite tu contraseña"
                                    value={formData.confirmPassword}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <button 
                                className="btn btn-primary w-100 py-3 fw-bold shadow-sm rounded-3"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                ) : "Crear Mi Cuenta"}
                            </button>
                        </form>

                        <div className="text-center mt-4">
                            <p className="text-muted small">
                                ¿Ya eres miembro? <Link to="/login" className="text-primary text-decoration-none fw-bold">Inicia sesión</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Register