function TrabajosEjecutar({ trabajo, actualizarCampo }) {
  return (
    <section className="tarjeta">
      <div className="tarjeta-encabezado">
        <span className="numero-seccion">2</span>

        <div>
          <h2>Trabajos a ejecutar</h2>
          <p>Describe las actividades que se realizarán</p>
        </div>
      </div>

      <div className="campo">
        <label htmlFor="trabajosEjecutar">
          Descripción
        </label>

        <textarea
          id="trabajosEjecutar"
          rows="6"
          placeholder="Describe los trabajos que se ejecutarán..."
          value={trabajo.trabajosEjecutar}
          onChange={(e) =>
            actualizarCampo(
              "trabajosEjecutar",
              e.target.value
            )
          }
        />
      </div>
    </section>
  );
}

export default TrabajosEjecutar;