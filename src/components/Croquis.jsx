function Croquis() {
  const agregarCroquis = () => {
    alert("Aquí conectaremos Google My Maps.");
  };

  return (
    <section className="tarjeta tarjeta-croquis">
      <div className="tarjeta-encabezado">
        <span className="numero-seccion">3</span>

        <div>
          <h2>Croquis de localización</h2>
          <p>Agrega el mapa correspondiente al trabajo</p>
        </div>
      </div>

      <div className="croquis-placeholder">
        <div className="croquis-icono">🗺️</div>

        <h3>El croquis aparecerá aquí</h3>

        <p>
          Aquí podrás agregar el mapa correspondiente al
          trabajo utilizando Google My Maps.
        </p>

        <button
          type="button"
          className="boton-mapa"
          onClick={agregarCroquis}
        >
          + Agregar croquis
        </button>
      </div>
    </section>
  );
}

export default Croquis;