import Header from "../components/Header";
import DatosTrabajo from "../components/DatosTrabajo";
import TrabajosEjecutar from "../components/TrabajosEjecutar";
import Croquis from "../components/Croquis";
import DetalleReparacion from "../components/DetalleReparacion";
import Firmas from "../components/Firmas";

function NuevoTrabajo({
  trabajo,
  actualizarCampo,
  onRegresar,
}) {
  const guardarTrabajo = () => {
    console.log("Trabajo actual:", trabajo);

    alert(
      "Por ahora el trabajo se encuentra en memoria. " +
      "Después implementaremos el guardado."
    );
  };

  return (
    <main className="nuevo-trabajo">
      <Header
        titulo="Nuevo trabajo"
        mostrarRegresar={true}
        onRegresar={onRegresar}
      />

      <form
        className="formulario"
        onSubmit={(e) => e.preventDefault()}
      >
        <DatosTrabajo
          trabajo={trabajo}
          actualizarCampo={actualizarCampo}
        />

        <TrabajosEjecutar
          trabajo={trabajo}
          actualizarCampo={actualizarCampo}
        />

        <Croquis />

        <DetalleReparacion
          trabajo={trabajo}
          actualizarCampo={actualizarCampo}
        />

        <Firmas />

        <div className="acciones-formulario">
          <button
            type="button"
            className="boton-secundario boton-cancelar"
            onClick={onRegresar}
          >
            Cancelar
          </button>

          <button
            type="button"
            className="boton-principal boton-guardar"
            onClick={guardarTrabajo}
          >
            💾 Guardar trabajo
          </button>
        </div>
      </form>
    </main>
  );
}

export default NuevoTrabajo;