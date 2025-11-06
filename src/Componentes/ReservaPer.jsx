import React, {useState} from 'react';
import { Link } from 'react-router-dom';
import './Estilos/reservaper.css';

export const ReservaPer = () => {
    const [personas, setPersonas] = useState(null);
  return (
    <div>
        <div className="reserva-section">
            <h2 className="titulo">AYLLU</h2>
            <div className="reserva-container">
                <div className="reserva-header">
                    <div className="reserva-step active">
                        <img src="/img/persona.png" alt="Personas" className="reserva-icon" />
                        <span>Personas</span>
                    </div>
                    <div className="reserva-step">
                        <img src="/img/calendario.png" alt="Fecha" className="reserva-icon" />
                        <span>Fecha</span>
                    </div>
                    <div className="reserva-step">
                        <img src="/img/tiempo.png" alt="Hora" className="reserva-icon" />
                        <span>Hora</span>
                    </div>
                    <div className="reserva-step">
                        <img src="/img/datos.png" alt="Datos" className="reserva-icon" />
                        <span>Datos</span>
                    </div>
                </div>

                <div className="reserva-content">
                <h2>Seleccione el número de personas que asistirán</h2>
                <div className="reserva-buttons">
                    {[1, 2, 3, 4, 5, 6].map((num) => (
                    <button
                        key={num}
                        className={`reserva-num ${personas === num ? "selected" : ""}`}
                        onClick={() => setPersonas(num)}
                    >
                        {num}
                    </button>
                    ))}
                </div>
                </div>
                <div className="botones-navegacion">
                    <Link to="/experiencias">
                    <button className="btn-volver">Volver</button>
                    </Link>
                    <Link to="/reservaFecha">
                    <button className="btn-continuar">Continuar</button>
                    </Link>
                </div>
            </div>
        </div>
    </div>
  )
}