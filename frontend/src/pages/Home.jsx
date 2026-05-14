import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="container mt-5">
            <div className="row align-items-center py-5">
                <div className="col-lg-6 text-center text-lg-start mb-5 mb-lg-0">
                    <h1 className="display-3 fw-bold mb-4 text-dark">
                        Viaja al destino de <span className="text-primary">tus sueños</span>
                    </h1>
                    <p className="lead mb-5 text-muted">
                        Descubre una nueva forma de gestionar tus vuelos. Seguridad, rapidez y la mejor experiencia de usuario en un solo lugar.
                    </p>
                    <div className="d-flex flex-column flex-sm-row gap-3 justify-content-center justify-content-lg-start">
                        <Link to="/flights" className="btn btn-primary btn-lg px-5 py-3 shadow-sm fw-bold">
                            Ver Vuelos
                        </Link>
                        <Link to="/register" className="btn btn-outline-dark btn-lg px-5 py-3 shadow-sm fw-bold">
                            Registrarse
                        </Link>
                    </div>
                </div>
                <div className="col-lg-6">
                    <div className="card border-0 shadow-lg p-2 bg-white rounded-5 overflow-hidden">
                        <img 
                            src="https://images.unsplash.com/photo-1436491865332-7a61a109c05c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                            alt="Aviation" 
                            className="img-fluid rounded-5 shadow-sm"
                        />
                    </div>
                </div>
            </div>

            <div className="row mt-5 py-5 text-center g-4">
                <div className="col-md-4">
                    <div className="p-4 card h-100 border-0 shadow-sm rounded-4">
                        <div className="h1 text-primary mb-3">✈️</div>
                        <h3 className="h5 fw-bold">Gestión de Vuelos</h3>
                        <p className="text-muted small">Administra orígenes, destinos y capacidades con total control.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="p-4 card h-100 border-0 shadow-sm rounded-4">
                        <div className="h1 text-primary mb-3">🔒</div>
                        <h3 className="h5 fw-bold">Seguridad</h3>
                        <p className="text-muted small">Tus datos y reservas protegidos con tecnología de vanguardia.</p>
                    </div>
                </div>
                <div className="col-md-4">
                    <div className="p-4 card h-100 border-0 shadow-sm rounded-4">
                        <div className="h1 text-primary mb-3">📅</div>
                        <h3 className="h5 fw-bold">Reservas Rápidas</h3>
                        <p className="text-muted small">Reserva tu asiento en segundos y gestiona tus viajes fácilmente.</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home