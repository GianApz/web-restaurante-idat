import React from 'react'
import './Estilos/experiencias.css'
import { Link } from 'react-router-dom'

export const Experiencias = () => {
  return (
    <div>
        <div className="experiencias-section text-light text-start">
            <div className="experiencias-content">
                <h2 className="fw-bold mb-3">AYLLU</h2>
                <Link to="/">
                <button className="btn-volverex">Volver al inicio</button>
                </Link>

                <div className="reservaciones mt-4">
                <h5 className="fw-bold text-uppercase">Reservaciones</h5>
                <p>
                    Asegura tu mesa en Ayllu, Cocina de Origen a través de nuestro sistema de reserva instantánea. 
                    Para garantizar una experiencia fluida, el límite de personas por reserva online es de 6 comensales por mesa. 
                    Si su grupo excede este número, o si requiere la reserva de un espacio privado o para un evento especial, 
                    le rogamos que se comunique directamente con nuestro equipo al correo 
                    <strong> reservas@ayllucocina.com</strong>.
                </p>
                <p>
                    <strong>Nuestros días y horarios de atención son:</strong><br/>
                    • <strong>Almuerzo:</strong> Martes a Sábado, 12:30 p.m. - 3:00 p.m.<br/>
                    • <strong>Cena:</strong> Lunes a Sábado, 7:00 p.m. - 10:30 p.m.
                </p>
                </div>

                <h5 className="mt-5 fw-bold text-uppercase">Experiencias</h5>

                <div className="contenedor mt-3">
                <h5>La Raíz: Menú Degustación Clásico</h5>
                <p>
                    Una inmersión esencial en los sabores fundacionales del Perú. Disfruta de un menú de cinco pasos que presenta 
                    las interpretaciones más aplaudidas de nuestros clásicos, desde la costa hasta la sierra. 
                    Una experiencia directa y profunda que celebra la materia prima pura y el orgullo de nuestras raíces.
                </p>
                </div>

                <div className="contenedor mt-3">
                <h5>El Territorio: Viaje con Maridaje de Altura</h5>
                <p>
                    Descubre la diversidad de los ecosistemas peruanos. Este menú de siete pasos te guía a través de distintas altitudes 
                    y climas, maridado meticulosamente con una selección de vinos, piscos de autor y destilados peruanos elegidos por 
                    nuestro sumiller. Una armonía perfecta entre el plato y la copa.
                </p>
                </div>

                <div className="contenedor mt-3">
                <h5>La Cosecha: Experiencia de Chef (Exclusiva)</h5>
                <p>
                    Una mesa limitada y exclusiva. Accede a las creaciones de temporada que no están en nuestra carta habitual. 
                    Un viaje de nueve pasos diseñado personalmente por el Chef Ejecutivo, basado en la mejor cosecha del día 
                    y un maridaje premium. Es la máxima expresión de nuestra cocina de origen y vanguardia.
                </p>
                </div>

                <div className="text-center">
                    <Link to="/reservaPersonas">
                    <button className="btn-reservar fw-bold mt-4">Reservar Ahora</button>
                    </Link> 
                </div>
            </div>
        </div>
    </div>
  )
}