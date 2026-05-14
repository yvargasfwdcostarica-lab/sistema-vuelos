import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"

import Navbar from "./components/Navbar"
import ProtectedRoute from "./components/ProtectedRoute"

import Home from "./pages/Home"
import Login from "./pages/Login"
import Register from "./pages/Register"
import Flights from "./pages/Flights"
import Reservations from "./pages/Reservations"
import AdminDashboard from "./pages/AdminDashboard"
import CreateFlight from "./pages/CreateFlight"
import EditFlight from "./pages/EditFlight"

function App() {
    return (
        <AuthProvider>
            <BrowserRouter>
                <Navbar />

                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route path="/flights" element={<Flights />} />
                    
                    <Route 
                        path="/reservations" 
                        element={
                            <ProtectedRoute>
                                <Reservations />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/admin" 
                        element={
                            <ProtectedRoute role="admin">
                                <AdminDashboard />
                            </ProtectedRoute>
                        } 
                    />
                    
                    <Route 
                        path="/create-flight" 
                        element={
                            <ProtectedRoute role="admin">
                                <CreateFlight />
                            </ProtectedRoute>
                        } 
                    />

                    <Route 
                        path="/edit-flight/:id" 
                        element={
                            <ProtectedRoute role="admin">
                                <EditFlight />
                            </ProtectedRoute>
                        } 
                    />
                </Routes>
            </BrowserRouter>
        </AuthProvider>
    )
}

export default App