import { useState, useContext } from "react"
import api from "../services/api"
import { AuthContext } from "../context/AuthContext"
import { useNavigate, Link } from "react-router-dom"

function Login() {
    const [correo, setCorreo] = useState("")
    const [password, setPassword] = useState("")
    const [status, setStatus] = useState({ type: "", message: "" })
    const [loading, setLoading] = useState(false)

    const { login } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setStatus({ type: "", message: "" })

        try {
            const response = await api.post("/auth/login", {
                correo,
                password
            })

            setStatus({ type: "success", message: "✨ ¡Ingreso exitoso! Bienvenido." })
            
            setTimeout(() => {
                login(response.data.user, response.data.token)
                navigate("/")
            }, 1500)

        } catch (error) {
            setStatus({ 
                type: "danger", 
                message: error.response?.data?.message || "❌ Credenciales inválidas o error de servidor" 
            })
            setLoading(false)
        }
    }

    return (
        <div className="container mt-5">
            <style>{`
                .login-card {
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
                    <div className="card shadow-lg border-0 rounded-4 p-4 login-card">
                        <div className="text-center mb-4">
                            <div className="h1 text-primary mb-2">🔑</div>
                            <h2 className="fw-bold text-dark">Bienvenido de nuevo</h2>
                            <p className="text-muted">Ingresa tus credenciales para continuar</p>
                        </div>

                        {status.message && (
                            <div className={`alert alert-${status.type} border-0 rounded-3 status-message mb-4 shadow-sm d-flex align-items-center`}>
                                {status.message}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <label className="form-label small fw-bold text-muted">Correo Electrónico</label>
                                <input
                                    type="email"
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="correo@ejemplo.com"
                                    value={correo}
                                    onChange={(e) => setCorreo(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="form-label small fw-bold text-muted">Contraseña</label>
                                <input
                                    type="password"
                                    className="form-control bg-light border-0 py-2"
                                    placeholder="Tu contraseña"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <button 
                                className="btn btn-primary w-100 py-3 fw-bold shadow-sm rounded-3"
                                disabled={loading}
                            >
                                {loading ? (
                                    <span className="spinner-border spinner-border-sm me-2"></span>
                                ) : "Ingresar al Sistema"}
                            </button>
                        </form>

                        <div className="text-center mt-4">
                            <p className="text-muted small">
                                ¿No tienes una cuenta? <Link to="/register" className="text-primary text-decoration-none fw-bold">Regístrate gratis</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Login