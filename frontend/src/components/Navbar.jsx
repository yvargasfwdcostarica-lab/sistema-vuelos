import { Link, useNavigate } from "react-router-dom"
import { useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function Navbar() {
    const { user, logout } = useContext(AuthContext)
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate("/login")
    }

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm py-3 sticky-top">
            <div className="container">
                <Link className="navbar-brand fw-bold d-flex align-items-center" to="/">
                    <span className="me-2 fs-3">✈️</span>
                    <span className="tracking-tighter">AirSystem</span>
                </Link>

                <button className="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarNav">
                    <ul className="navbar-nav ms-auto align-items-center">
                        <li className="nav-item">
                            <Link className="nav-link px-3 fw-medium" to="/flights">Vuelos</Link>
                        </li>

                        {!user ? (
                            <>
                                <li className="nav-item ms-lg-2">
                                    <Link className="nav-link px-3" to="/login">Iniciar Sesión</Link>
                                </li>
                                <li className="nav-item ms-lg-2">
                                    <Link className="btn btn-primary rounded-pill px-4 fw-bold" to="/register">Registrarse</Link>
                                </li>
                            </>
                        ) : (
                            <>
                                <li className="nav-item ms-lg-3">
                                    <Link className="nav-link px-3" to="/reservations">Mis Reservas</Link>
                                </li>
                                
                                {user.rol === "admin" && (
                                    <li className="nav-item ms-lg-2">
                                        <Link className="btn btn-outline-warning rounded-pill px-4 fw-bold btn-sm" to="/admin">Panel Admin</Link>
                                    </li>
                                )}

                                <li className="nav-item dropdown ms-lg-3">
                                    <div className="d-flex align-items-center bg-secondary bg-opacity-25 rounded-pill px-3 py-1">
                                        <span className="text-white small me-2 d-none d-md-inline">Hola, <strong>{user.nombre}</strong></span>
                                        <button 
                                            className="btn btn-sm btn-link text-white p-0 text-decoration-none" 
                                            onClick={handleLogout}
                                            title="Cerrar Sesión"
                                        >
                                            🚪
                                        </button>
                                    </div>
                                </li>
                            </>
                        )}
                    </ul>
                </div>
            </div>
        </nav>
    )
}

export default Navbar