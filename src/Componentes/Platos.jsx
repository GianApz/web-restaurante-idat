import React from 'react'
import { Carousel } from "react-bootstrap";
import './Estilos/platos.css';

export const Platos = () => {
  return (
    <div>
        <div id='platos' className="section-three-cards py-5">
            <h2 className="text-center mb-5 fw-bold fs-1">Nuestras experiencias incluyen</h2>

            <div className="container">
                <Carousel interval={null} indicators={false}>
          
                    <Carousel.Item>
                        <div className="row g-4 justify-content-center text-center">
                        <div className="col-12 col-md-4">
                            <img src="/img/solomillo.jpg" alt="Solomillo" className="three-img mb-3" />
                            <h5 className="fw-bold fs-4">Solomillo al Ron Añejo</h5>
                            <p>Jugoso corte de solomillo de ternera,<br/> marinado y flambeado con ron añejo,<br/> servido sobre una cama de patatas<br/> panaderas y espárragos trigueros.</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <img src="/img/lasaña.jpg" alt="Lasaña" className="three-img mb-3" />
                            <h5 className="fw-bold fs-4">Lasaña de Boletus</h5>
                            <p>Pasta fresca artesanal con un relleno<br/> de setas boletus y champiñones<br/> salteados. Salsa cremosa de huancaína<br/> suave y notas de aceite de trufa blanca<br/> peruana.</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <img src="/img/tacos.jpg" alt="Tacos" className="three-img mb-3" />
                            <h5 className="fw-bold fs-4">Tacos "Al Pas” Gourmet</h5>
                            <p>Láminas finas de cerdo de origen libre,<br/> adobado con achiote y especias.<br/> Servido en tortillas de maíz con piña<br/> caramelizada en piloncillo y aguacate<br/> cremoso.</p>
                        </div>
                        </div>
                    </Carousel.Item>

                    <Carousel.Item>
                        <div className="row g-4 justify-content-center text-center">
                        <div className="col-12 col-md-4">
                            <img src="/img/pato.jpg" alt="Pato a la Naranja" className="three-img mb-3" />
                            <h5 className="fw-bold fs-4">Pato a la Naranja</h5>
                            <p>Con ingredientes como chile ancho,<br/> especias locales y jugo de naranja<br/> agria o dulce, esta preparación combina<br/> lo mejor de dos mundos: técnica<br/> europea y sabor tradicional mexicano.</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <img src="/img/ternera.jpg" alt="Ternera con Pastel de Papas" className="three-img mb-3" />
                            <h5 className="fw-bold fs-4">Ternera con Pastel de Papas</h5>
                            <p>Tradición y creatividad se unen este<br/> delicioso entrecot acompañado de pastel<br/> de patata y queso. Perfecto para<br/> poner en tu mesa en una reunión familiar.</p>
                        </div>
                        <div className="col-12 col-md-4">
                            <img src="/img/lomo.jpg" alt="Lomo Salteado" className="three-img mb-3" />
                            <h5 className="fw-bold fs-4">Lomo Salteado</h5>
                            <p>Con ingredientes como carne de res, cebolla,<br/> ají verde, vinagre tinto o blanco, tomate,<br/> perejil y papas. A veces el sillao y un chorrito de<br/> pisco son el toque perfecto para poder<br/> llevarte a la boca un trozo de este delicioso manjar.</p>
                        </div>
                        </div>
                    </Carousel.Item>
                </Carousel>
            </div>
        </div>
    </div>
  )
}