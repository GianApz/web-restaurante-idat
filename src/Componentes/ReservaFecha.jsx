import React, {useState} from 'react'
import { Link } from 'react-router-dom';
import './Estilos/reservafecha.css';


const diasNoviembre = Array.from({ length: 30 }, (_, i) => i + 1);
const diasDiciembre = Array.from({ length: 31 }, (_, i) => i + 1);
export const ReservaFecha = () => {
  const [fechaSeleccionada, setFechaSeleccionada] = useState(null);

  return (
    <div>
        <div className="reservafecha-section">
            <div className="reservafecha-wrapper">
                <h2 className="titulofecha">AYLLU</h2>
                <div className="reservacha-container">
                    <div className="reservafecha-header">
                        <div className="reservafecha-step">
                            <img src="img/persona.png" alt="Personas" className="reserva-icon" />
                            <span>Personas</span>
                        </div>
                        <div className="reservafecha-step active">
                            <img src="img/calendario.png" alt="Fecha" className="reserva-icon" />
                            <span>Fecha</span>
                        </div>
                        <div className="reservafecha-step">
                            <img src="img/tiempo.png" alt="Hora" className="reserva-icon" />
                            <span>Hora</span>
                        </div>
                        <div className="reservafecha-step">
                            <img src="img/datos.png" alt="Datos" className="reserva-icon" />
                            <span>Datos</span>
                        </div>
                    </div>

                    <h2 className="titulofechavisita">Selecciona la fecha de tu visita</h2>

                    <div className="calendarios">
                        <div className="calendario">
                        <h3>Noviembre</h3>
                        <div className="semana">
                        {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
                        <div key={d} className="dia-semana">{d}</div>
                        ))}
                        </div>
                        <div className="dias">
                            {diasNoviembre.map((dia) => (
                            <button
                                key={`nov-${dia}`}
                                className={`dia-btn ${fechaSeleccionada === `nov-${dia}` ? "selected" : ""}`}
                                onClick={() => setFechaSeleccionada(`nov-${dia}`)}
                            >
                                {dia}
                            </button>
                            ))}
                        </div>
                        </div>

                        <div className="calendario">
                        <h3>Diciembre</h3>
                        <div className="semana">
                        {["Lun", "Mar", "Mié", "Jue", "Vie", "Sáb", "Dom"].map((d) => (
                        <div key={d} className="dia-semana">{d}</div>
                        ))}
                        </div>
                        <div className="dias">
                            {diasDiciembre.map((dia) => (
                            <button
                                key={`dic-${dia}`}
                                className={`dia-btn ${fechaSeleccionada === `dic-${dia}` ? "selected" : ""}`}
                                onClick={() => setFechaSeleccionada(`dic-${dia}`)}
                            >
                                {dia}
                            </button>
                            ))}
                        </div>
                        </div>
                    </div>
                    <div className="botones-navegacion">
                    <Link to="/reservaPersonas">
                    <button className="btn-volver">Volver</button>
                    </Link>
                    <Link to="/reservaHora">
                    <button className="btn-continuar">Continuar</button>
                    </Link>
                </div>
                </div>
            </div>
        </div>
    </div>
  )
}