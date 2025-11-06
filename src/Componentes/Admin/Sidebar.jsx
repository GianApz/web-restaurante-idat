import React from 'react'
import './sidebar.css'
import { Link } from 'react-router-dom'

export const Sidebar = () => {
  return (
    <div>
        <div className="sidebar">
          <h2>Admin</h2>
          <ul>
            <Link to="/ReservasHechas" style={{ textDecoration: 'none', color: 'inherit' }}>
            <li>🏠 Reservas Hechas</li>
            </Link>
            <Link to="/GestionReserva" style={{ textDecoration: 'none', color: 'inherit' }}>
            <li>🗂️ Gestión de Reservas</li>
            </Link>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit' }}>
            <li>Cerrar Sesión</li>
            </Link>
          </ul>
        </div>
    </div>
  )
}