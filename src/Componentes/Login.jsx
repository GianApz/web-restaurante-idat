import React from 'react'
import './Estilos/login.css';
import { Link } from 'react-router-dom';

export const Login = () => {
  return (
    <div>
        <div className="login-section d-flex justify-content-center align-items-center">
            <div className="login-box text-center text-white p-5 rounded-4">
                <h2 className="fw-bold mt-3 mb-4">Iniciar Sesión</h2>
                <form>
                <div className="datos mb-3">
                    <p>Correo electrónico</p>
                    <input type="email" className="form-control input-login" placeholder="Hey@gmail.com" required />
                </div>
                <div className="datos mb-3">
                    <p>Contraseña</p>
                    <input type="password" className="form-control input-login" placeholder="Contraseña" required />
                </div>
                <Link to="/">
                <button type="submit" className="btn btn-login fw-bold mt-4">Ingresar</button>
                </Link>
                </form>
                <p className="mt-3">
                ¿Aún no tienes cuenta?<br/>
                <Link to="/registro" className="text-decoration-none text-light fw-bold">
                Regístrate aquí
                </Link>
                </p>
            </div>
        </div>
    </div>
  )
}