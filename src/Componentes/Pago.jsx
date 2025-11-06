import React from 'react'
import './Estilos/pago.css';
import { Link } from 'react-router-dom';

export const Pago = () => {
  return (
    <div>
        <div className="pago-section d-flex justify-content-center align-items-center">
        <div className="pago-container p-4">
          
          <div className="pago-resumen mb-4">
            <h3 className="pago-subtitulo">Resumen Detallado de tu Reserva</h3>
            <ul className="list-unstyled pago-lista">
              
              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/cubierto.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Restaurante:</strong>
                </div>
                <div className="col-md-6">Ayllu, Cocina de Origen</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/direction.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Dirección:</strong>
                </div>
                <div className="col-md-6">Calle de la Raíz 345, Miraflores, Lima</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/telefo.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Contacto:</strong>
                </div>
                <div className="col-md-6">+51 1 700 8900</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/person.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Personas:</strong>
                </div>
                <div className="col-md-6">4 personas</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/calend.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Fecha:</strong>
                </div>
                <div className="col-md-6">Jueves, 15 de Noviembre</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/oclock.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Hora:</strong>
                </div>
                <div className="col-md-6">8:00 p.m.</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/estrella.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Experiencia:</strong>
                </div>
                <div className="col-md-6">El Territorio: Viaje con Maridaje de Altura</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/notas.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Detalles:</strong>
                </div>
                <div className="col-md-6">(7) pasos + maridaje de vinos y destilados peruanos</div>
              </li>

              <li className="row align-items-center mb-2">
                <div className="col-md-6 d-flex align-items-center">
                  <img src="/img/sol.png" alt="icon" className="me-2 pago-icon"/>
                  <strong>Requerimientos Especiales:</strong>
                </div>
                <div className="col-md-6">Alérgico al gluten. Preferencia de mesa cerca de la ventana.</div>
              </li>
            </ul>
          </div>

          <div className="pago-monto mb-4">
            <h3 className="pago-subtitulo">Monto total a pagar</h3>
            <div className="pago-monto-detalle">
                <div className="pago-monto-item">
                    <span className="pago-monto-label">Precio Experiencia:</span>
                    <span className="pago-monto-value">S/ 350.00 × 4 personas</span>
                </div>
                <div className="pago-monto-item">
                    <span className="pago-monto-label">Subtotal:</span>
                    <span className="pago-monto-value">S/ 1400.00</span>
                </div>
                <div className="pago-monto-item">
                    <span className="pago-monto-label">Cargo por Servicio:</span>
                    <span className="pago-monto-value">S/ 140.00 (10%)</span>
                </div>
                <div className="pago-monto-item">
                    <span className="pago-monto-label">Total a Pagar:</span>
                    <span className="pago-monto-value">S/ 1540.00</span>
                </div>
            </div>
         </div>

          <form className="pago-formulario">
            <h3 className="pago-subtitulo mb-3">Añadir información de tarjeta</h3>

            <div className="row g-3">
              <div className="col-md-4">
                <input type="text" placeholder="Número de Tarjeta" className="form-control pago-input" />
              </div>
              <div className="col-md-4">
                <input type="text" placeholder="Fecha de Vencimiento" className="form-control pago-input" />
              </div>
              <div className="col-md-4">
                <input type="text" placeholder="CVV / CVC" className="form-control pago-input" />
              </div>

              <div className="col-md-4">
                <input type="email" placeholder="Correo electrónico" className="form-control pago-input" />
              </div>
              <div className="col-md-4">
                <input type="text" placeholder="Nombre" className="form-control pago-input" />
              </div>
              <div className="col-md-4">
                <input type="text" placeholder="Apellido" className="form-control pago-input" />
              </div>
            </div>
            <div className="form-check mt-4 mb-4 ms-3 text-start">
                <input className="form-check-input" type="checkbox" id="politica" />
                <label className="formpago-check-label" htmlFor="politica">
                Tu pago es 100% seguro y encriptado. Al confirmar, aceptas<br/>
                nuestra Política de Pagos y Términos y Condiciones de Reserva
                </label>
            </div>
            <div className="pago-botones-navegacion"> 
              <Link to="/reservaDatos">
                <button className="pago-btn-volver">Volver</button>
              </Link>
              <Link to="/">
                <button className="pago-btn-continuar">Proceder al Pago</button> 
              </Link>      
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}