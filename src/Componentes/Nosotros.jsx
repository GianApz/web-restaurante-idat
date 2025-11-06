import React from 'react'
import './Estilos/nosotros.css';

export const Nosotros = () => {
  return (
    <div>
        <div id='nosotros' className="nosotros-section py-5">
            <div className="container">
        
            <h2 className="text-center fw-bold mb-5">Sobre Nosotros</h2>
        
                <div className="row align-items-center">

                    <div className="col-12 col-md-6 mb-4 mb-md-0">
                        <p>Nuestra Pasión en Cada Plato</p>
                        <h3 className="fw-bold mb-3">Ingredientes frescos, recetas<br/> auténticas y un sabor que te<br/> transporta.</h3>
                        <p>
                        Cada plato en Ayllu es una oda a la tradición y la calidad. Desde<br/> la selección de los ingredientes más frescos hasta la<br/> presentación final, cuidamos cada detalle. Nuestro menú es una<br/> cuidadosa curación que celebra  la cocina milenaria peruana,<br/> perfecto para cualquier ocasión. Haz tu reserva ahora y<br/> permítenos deleitar tus sentidos.
                        </p>
                    </div>

                    <div className="col-12 col-md-6 text-center">
                        <img src="/img/nosotros.jpg" alt="Nosotros" className="nosotros-img"/>
                    </div>

                </div>
            </div>
        </div>
    </div>
  )
}