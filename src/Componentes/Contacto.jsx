import React from 'react'
import './Estilos/contacto.css';

export const Contacto = () => {
  return (
    <div>
        <div id='contacto' className="contactos-section py-5">
            <div className="container text-white text-center">
        
            <h2 className="fw-bold mb-5">Contáctanos</h2>

                <div className="row g-4 justify-content-center">

                    <div className="col-12 col-md-4">
                        <h4 className="fw-bold mb-2">Dirección</h4>
                        <p><br/>Calle de la Raíz 345, Distrito<br/> de Miraflores, Lima, Perú<br/> (Ref: Cerca del malecón)</p>
                    </div>

                    <div className="col-12 col-md-4">
                        <h4 className="fw-bold mb-2">Teléfono/E-mail</h4>
                        <p><br/>+51 1 700 8900 (Horario: 10:00 - 22:00) <br/><br/> info@ayllucocina.com<br/><br/> reservas@ayllucocina.com</p>
                    </div>

                    <div className="col-12 col-md-4">
                        <h4 className="fw-bold mb-4">Redes Sociales</h4>
                        <p className="d-flex align-items-center justify-content-center gap-2">
                            <img src="/img/facebook.png" alt="Facebook" className="social-icon" />
                            Ayllu, Cocina de Origen
                        </p>
                        <p className="d-flex align-items-center justify-content-center gap-2">
                            <img src="/img/instagram.png" alt="Instagram" className="social-icon" />
                            @AylluCocina
                        </p>
                        <p className="d-flex align-items-center justify-content-center gap-2">
                            <img src="/img/tiktok.png" alt="TikTok" className="social-icon" />
                            @AylluChef
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}