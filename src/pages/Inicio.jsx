import Header from "../components/Header";

function Inicio({ onNuevoTrabajo }) {
  return (
    <main className="inicio">
      <Header
        titulo="Trabajos de campo"
        subtitulo="Gestor de croquis y reportes"
      />

      <section className="inicio-contenido">
        <button
          className="boton-principal"
          onClick={onNuevoTrabajo}
        >
          <span className="boton-icono">+</span>

          <span>
            <strong>Nuevo trabajo</strong>
            <small>Crear un nuevo reporte</small>
          </span>
        </button>

        <section className="seccion-recientes">
          <div className="seccion-titulo">
            <div>
              <h2>Trabajos recientes</h2>
              <p>Historial de trabajos realizados</p>
            </div>
          </div>

          <div className="trabajo-vacio">
            <div className="trabajo-vacio-icono">
              📋
            </div>

            <h3>Aún no hay trabajos</h3>

            <p>
              Cuando crees tu primer trabajo aparecerá aquí
              para que puedas consultarlo posteriormente.
            </p>

            <button
              className="boton-secundario"
              onClick={onNuevoTrabajo}
            >
              Crear primer trabajo
            </button>
          </div>
        </section>
      </section>
    </main>
  );
}

export default Inicio;