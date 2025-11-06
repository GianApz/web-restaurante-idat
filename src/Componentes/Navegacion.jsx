import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";
import { Link } from 'react-router-dom';

export const Navegacion = () => {
  return (
    <div>
        <nav className="navbar navbar-expand-lg navbar-dark bg-transparent fixed-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#inicio">
          AYLLU
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto align-items-lg-center">
            <li className="nav-item">
              <a className="nav-link active" href="#inicio">
                Inicio
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#platos">
                Platos
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#nosotros">
                Nosotros
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#contacto">
                Contacto
              </a>
            </li>
            <li className="nav-item">
              <Link to="/experiencias" className="nav-link">
                Reservas
              </Link>
            </li>
          </ul>
          <div className="ms-lg-3">
              <Link to="/login" className="login-icon">
                <img src="/img/login.png" alt="Login" />
              </Link>
          </div>
          <div className="ms-lg-3">
              <Link to="/admin" className="login-iconadmin">
                <img src="/img/dashboard_admin.png" alt="Dashboard" />
              </Link>
          </div>
        </div>
      </div>
    </nav>
    </div>
  )
}