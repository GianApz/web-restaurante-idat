import React from 'react'
import './reservashechas.css'
import { Sidebar } from './Sidebar';
import { Header } from './Header';

export const ReservasHechas = () => {
  return (
    <div>
      <div className="admin-container">
        <Sidebar />
        <div className="admin-main">
          <Header />
          <div className="card">
            <h3>Reservas Hechas</h3>
            <p>Total: 8</p>
            <table>
                <thead>
                <tr>
                    <th>Cliente</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                </tr>
                </thead>
                <tbody>
                <tr><td>Ana López</td><td>04/11/2025</td><td>10:00</td></tr>
                <tr><td>José Ramos</td><td>05/11/2025</td><td>12:30</td></tr>
                <tr><td>Juan Pérez</td><td>04/11/2025</td><td>10:30</td></tr>
                <tr><td>María Díaz</td><td>05/11/2025</td><td>14:30</td></tr>
                <tr><td>Ana López</td><td>04/11/2025</td><td>10:00</td></tr>
                <tr><td>José Ramos</td><td>05/11/2025</td><td>12:30</td></tr>
                <tr><td>Juan Pérez</td><td>04/11/2025</td><td>10:30</td></tr>
                <tr><td>María Díaz</td><td>05/11/2025</td><td>14:30</td></tr>
                </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}