import React from 'react'
import { Link } from 'react-router-dom';
import './Estilos/reservadatos.css';

export const ReservaDatos = () => {
  return (
    <div>
        <div className="reservadatos-section">
            <div className="reservadatos-wrapper">
            <h2 className="reservadatos-titulo">AYLLU</h2>
            <div className="reservadatos-container">
                <div className="reservadatos-header">
                    <div className="reservadatos-step">
                        <img src="img/persona.png" alt="Personas" className="reservadatos-icon" />
                        <span>Personas</span>
                    </div>
                    <div className="reservadatos-step">
                        <img src="img/calendario.png" alt="Fecha" className="reservadatos-icon" />
                    <span>Fecha</span>
                    </div>
                    <div className="reservadatos-step">             
                        <img src="img/tiempo.png" alt="Hora" className="reservadatos-icon" />
                    <span>Hora</span>
                    </div>
                    <div className="reservadatos-step active">
                    <img src="img/datos.png" alt="Datos" className="reservadatos-icon" />
                    <span>Datos</span>
                    </div>
                </div>

                <h2 className="reservadatos-subtitulo">Detalles para una Experiencia Ayllu Impecable</h2>

                <form className="reservadatos-form">
                    <div className="reservadatos-form-group">
                        <label>¿Tienes algún requerimiento en especial?</label>
                        <input type="text" placeholder="Escribe aquí" />
                    </div>
                    <div className="reservadatos-form-group">
                        <label>Requerimientos Adicionales</label>
                        <input type="text" placeholder="Esta opción no aplica para solicitudes de incremento del número de comensales" />
                    </div>
                    <div className="reservadatos-form-group">
                        <label>Intolerancia o alergias</label>
                        <input type="text" placeholder="Adaptamos nuestras experiencias para vegetarianos, veganos y personas con intolerancias." />
                    </div>
                </form>

                <div className="reservadatos-botones-navegacion">
                    <Link to="/reservaHora">
                    <button className="reservadatos-btn-volver">Volver</button>
                    </Link>
                    <Link to="/pago">
                    <button className="reservadatos-btn-continuar">Proceder al Pago</button>
                    </Link>
                </div>
                </div>
            </div>
        </div>
    </div>
  )
}
