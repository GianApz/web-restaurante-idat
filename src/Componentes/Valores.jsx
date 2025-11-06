import React from 'react'
import "./Estilos/valores.css";

export const Valores = () => {
  return (
    <div>
        <div className="section-image d-flex align-items-center justify-content-center">
            <div className="cards-container container">
                <div className="row g-4 justify-content-center">

                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/mountain.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Cocina de Origen</h5>
                            <p>Rescatamos los ingredientes<br/> más auténticos de las<br/> distintas regiones del Perú,<br/> honrando las técnicas<br/> ancestrales y a nuestros<br/> pequeños productores.</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/calendar.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Reserva Instantánea</h5>
                            <p>Nuestro sistema centralizado<br/> te garantiza confirmación<br/> inmediata de tu mesa, sin<br/> duplicidades ni conflictos de<br/> horario.</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/plant.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Materia Prima Pura</h5>
                            <p>Trabajamos exclusivamente<br/> con productos frescos,<br/> seleccionados diariamente<br/> para asegurar la máxima<br/> calidad y sabor en cada plato.</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/tazon.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Cultura y Tradición</h5>
                            <p>Cada experiencia en Ayllu es<br/> un homenaje a la rica historia<br/> culinaria peruana. Somos<br/> guardianes de sabores y<br/> narradores de historias.</p>
                        </div>
                    </div>

                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/star.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Experiencia Gourmet</h5>
                            <p>Elevamos la cocina tradicional<br/> a una expresión de alta<br/> gastronomía, cuidando el<br/> detalle, la técnica y la<br/> presentación en cada servicio.</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/heart.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Hospitalidad Ayllu</h5>
                            <p>Te recibimos como parte de<br/> nuestra comunidad. Nuestro<br/> servicio busca ser cálido,<br/> atento y personalizado,<br/> superando tus expectativas<br/> en cada visita.</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/map.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Trazabilidad Total</h5>
                            <p>Conoce la procedencia de<br/> cada ingrediente.<br/> Promovemos la transparencia<br/> en la cadena de suministro,<br/> desde el origen hasta tu<br/> mesa.</p>
                        </div>
                    </div>
                    <div className="col-6 col-md-3">
                        <div className="card-overlay-nav text-center p-3">
                            <img src="/img/clock.png" alt="icono" className="card-icon mt-2 mb-3" />
                            <h5 className="fw-bold">Gestión Eficiente</h5>
                            <p>Minimizamos los tiempos de<br/> espera. Nuestro control de<br/> aforo y horario de ocupación<br/> garantiza que tu experiencia<br/> comience y termine a la hora<br/> prevista.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}