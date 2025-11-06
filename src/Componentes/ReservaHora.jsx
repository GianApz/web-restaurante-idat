import React,{useState} from 'react'
import { Link } from 'react-router-dom';
import './Estilos/reservahora.css';

const horarios = [
  "12:30 p.m", "1:00 p.m", "1:30 p.m", "2:00 p.m",
  "2:30 p.m", "7:00 p.m", "7:30 p.m", "8:00 p.m",
  "8:30 p.m", "9:00 p.m", "9:30 p.m", "10:00 p.m"
];
export const ReservaHora = () => {
  const [horaSeleccionada, setHoraSeleccionada] = useState(null);

  return (
    <div>
        <div className="reservahora-section">
            <div className="reservahora-wrapper">
                <h2 className="titulohora">AYLLU</h2>
                <div className="reservahora-container">
                    <div className="reservahora-header">
                        <div className="reservahora-step">
                            <img src="img/persona.png" alt="Personas" className="reserva-icon" />
                        <span>Personas</span>
                        </div>
                        <div className="reservahora-step">
                            <img src="img/calendario.png" alt="Fecha" className="reserva-icon" />
                        <span>Fecha</span>
                        </div>
                        <div className="reservahora-step active">
                        <img src="img/tiempo.png" alt="Hora" className="reserva-icon" />
                        <span>Hora</span>
                        </div>
                        <div className="reservahora-step">
                        <img src="img/datos.png" alt="Datos" className="reserva-icon" />
                        <span>Datos</span>
                        </div>
                    </div>

                    <h2 className="titulohoravisita">Selecciona la hora de tu visita</h2>

                    <div className="reservahora-buttons columnas-3">
                        {horarios.map((hora) => (
                        <button
                            key={hora}
                            className={`reservahora-num ${horaSeleccionada === hora ? "selected" : ""}`}
                            onClick={() => setHoraSeleccionada(hora)}
                        >
                            {hora}
                        </button>
                        ))}
                    </div>

                    <div className="botones-navegacion">
                        <Link to="/reservaFecha">
                        <button className="btn-volver">Volver</button>
                        </Link>
                        <Link to="/reservaDatos">
                        <button className="btn-continuar">Continuar</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}