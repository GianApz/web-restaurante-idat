import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import {Navegacion} from "./Componentes/Navegacion";
import {Banner} from "./Componentes/Banner";
import {Valores} from "./Componentes/Valores";
import {Platos} from "./Componentes/Platos";
import {Nosotros} from "./Componentes/Nosotros";
import {Contacto} from "./Componentes/Contacto";
import {Footer} from "./Componentes/Footer";
import {Login} from "./Componentes/Login";
import {Registro} from "./Componentes/Registro";
import { Experiencias } from "./Componentes/Experiencias";
import { ReservaPer } from "./Componentes/ReservaPer";
import { ReservaFecha } from "./Componentes/ReservaFecha";
import { ReservaHora } from "./Componentes/ReservaHora";
import { ReservaDatos } from "./Componentes/ReservaDatos";
import { Pago } from "./Componentes/Pago";
import { Dashboard } from "./Componentes/Admin/Dashboard";
import { ReservasHechas } from "./Componentes/Admin/ReservasHechas";
import { GestionReserva } from "./Componentes/Admin/GestionReserva";

function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navegacion />
              <Banner />
              <Valores />
              <Platos />
              <Nosotros />
              <Contacto />
              <Footer />
            </>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/experiencias" element={<Experiencias />} />
        <Route path="/reservaPersonas" element={<ReservaPer />} />
        <Route path="/reservaFecha" element={<ReservaFecha />} />
        <Route path="/reservaHora" element={<ReservaHora />} />
        <Route path="/reservaDatos" element={<ReservaDatos />} />
        <Route path="/pago" element={<Pago />} />
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/reservashechas" element={<ReservasHechas />} />
        <Route path="/gestionreserva" element={<GestionReserva />} />
      </Routes>
    </Router>
  );
}

export default App;