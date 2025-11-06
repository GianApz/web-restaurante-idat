import React from 'react'
import './Estilos/registro.css';
import { Link } from 'react-router-dom';

export const Registro = () => {
  return (
    <div className="registro-section d-flex justify-content-center align-items-center">
      <div className="registro-box p-5 rounded-4 text-white">
        <h2 className="fw-bold mb-4">Crear cuenta</h2>

        <form>
          <div className="row">
            <div className="dato col-md-6 mb-3">
              <p>Nombre</p>
              <input type="text" className="form-control input-registro" placeholder="Ingresa tus nombres" />
            </div>
            <div className="dato col-md-6 mb-3">
              <p>Apellidos</p>
              <input type="text" className="form-control input-registro" placeholder="Ingresa tus apellidos" />
            </div>
          </div>

          <div className="dato mb-3">
            <p>Correo electrónico</p>
            <input type="email" className="form-control input-registro" placeholder="Hey@gmail.com" />
          </div>

          <div className="row">
            <div className="dato col-md-6 mb-3">
              <p>Contraseña</p>
              <input type="password" className="form-control input-registro" placeholder="Ingresar contraseña" />
            </div>
            <div className="dato col-md-6 mb-3">
              <p>Confirmar Contraseña</p>
              <input type="password" className="form-control input-registro" placeholder="Repite tu contraseña" />
            </div>
          </div>

          <div className="dato mb-3">
            <p>Teléfono</p>
            <input type="text" className="form-control input-registro" placeholder="Número telefónico" />
          </div>

          <div className="form-check mb-4 text-start">
            <input className="form-check-input" type="checkbox" id="politica" />
            <label className="form-check-label" htmlFor="politica">
              He leído y acepto la Política de<br/> Privacidad y los Términos y Condiciones.
            </label>
          </div>
          <Link to="/login">
          <button type="submit" className="btn-registro mb-3">
            Registrarse
          </button>
          </Link>
          <p className="text-center">
            ¿Ya tienes cuenta?<br/>
            <Link to="/login" className="text-decoration-none fw-bold text-white">
              Inicia Sesión.
            </Link>
          </p>
        </form>
      </div>
    </div>
  )
}