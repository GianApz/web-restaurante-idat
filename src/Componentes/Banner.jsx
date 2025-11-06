import React from 'react'
import "./Estilos/banner.css";
import { Link } from 'react-router-dom';

export const Banner = () => {
  return (
    <div>
        <div id="inicio" className="banner d-flex align-items-center justify-content-start text-start text-light">
            <div className="banner-content">
                <h1 className="fw-bold mb-3">Sabor, Tradición y<br/> Momentos<br/> Inolvidables</h1>
                <p className="lead fw-bold fs-5">La excelencia de nuestros platos se une a la<br/> eficiencia de nuestra tecnología. Hemos diseñado<br/> una experiencia de reserva online intuitiva y<br/> centralizada que te permite asegurar tu mesa en<br/> segundos, optimizando tu tiempo y garantizando<br/> tu disfrute.</p>
                <Link to="/experiencias">
                <button className="btn-custom mt-3">Reservar</button>
                </Link>
            </div>
        </div>
    </div>
  )
}