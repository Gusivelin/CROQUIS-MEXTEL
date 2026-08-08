import { useState } from "react";
import "./App.css";

import Inicio from "./pages/Inicio";
import NuevoTrabajo from "./pages/NuevoTrabajo";

function App() {
  const [vista, setVista] = useState("inicio");

  const [trabajo, setTrabajo] = useState({
    fecha: new Date().toISOString().split("T")[0],
    central: "",
    d10: "",
    terminalStrip: "",
    folio: "",
    trabajosEjecutar: "",
    detalleReparacion: "",
  });

  const actualizarCampo = (campo, valor) => {
    setTrabajo((anterior) => ({
      ...anterior,
      [campo]: valor,
    }));
  };

  return (
    <div className="app">
      {vista === "inicio" && (
        <Inicio
          onNuevoTrabajo={() => setVista("nuevo")}
        />
      )}

      {vista === "nuevo" && (
        <NuevoTrabajo
          trabajo={trabajo}
          actualizarCampo={actualizarCampo}
          onRegresar={() => setVista("inicio")}
        />
      )}
    </div>
  );
}

export default App;