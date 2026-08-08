function DetalleReparacion({
  trabajo,
  actualizarCampo,
}) {
  return (
    <section className="tarjeta">
      <div className="tarjeta-encabezado">
        <span className="numero-seccion">4</span>

        <div>
          <h2>Detalle de ejecución</h2>
          <p>Describe cómo se realizó la reparación</p>
        </div>
      </div>

      <div className="campo">
        <label htmlFor="detalleReparacion">
          Detalle
        </label>

        <textarea
          id="detalleReparacion"
          rows="7"
          placeholder="Describe las actividades realizadas, reparaciones, materiales utilizados, observaciones, etc."
          value={trabajo.detalleReparacion}
          onChange={(e) =>
            actualizarCampo(
              "detalleReparacion",
              e.target.value
            )
          }
        />
      </div>
    </section>
  );
}

export default DetalleReparacion;