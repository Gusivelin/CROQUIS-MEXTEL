function DatosTrabajo({ trabajo, actualizarCampo }) {
  return (
    <section className="tarjeta">
      <div className="tarjeta-encabezado">
        <span className="numero-seccion">1</span>

        <div>
          <h2>Información del trabajo</h2>
          <p>Datos generales del reporte</p>
        </div>
      </div>

      <div className="form-grid">
        <div className="campo campo-completo">
          <label htmlFor="fecha">Fecha</label>

          <input
            id="fecha"
            type="date"
            value={trabajo.fecha}
            onChange={(e) =>
              actualizarCampo("fecha", e.target.value)
            }
          />
        </div>

        <div className="campo">
          <label htmlFor="central">Central</label>

          <input
            id="central"
            type="text"
            placeholder="Ej. Central Norte"
            value={trabajo.central}
            onChange={(e) =>
              actualizarCampo("central", e.target.value)
            }
          />
        </div>

        <div className="campo">
          <label htmlFor="d10">D10</label>

          <input
            id="d10"
            type="text"
            placeholder="Ej. 024"
            value={trabajo.d10}
            onChange={(e) =>
              actualizarCampo("d10", e.target.value)
            }
          />
        </div>

        <div className="campo">
          <label htmlFor="terminalStrip">
            Terminal / Strip
          </label>

          <input
            id="terminalStrip"
            type="text"
            placeholder="Ej. TS-15"
            value={trabajo.terminalStrip}
            onChange={(e) =>
              actualizarCampo(
                "terminalStrip",
                e.target.value
              )
            }
          />
        </div>

        <div className="campo">
          <label htmlFor="folio">Folio</label>

          <input
            id="folio"
            type="text"
            placeholder="Número de folio"
            value={trabajo.folio}
            onChange={(e) =>
              actualizarCampo("folio", e.target.value)
            }
          />
        </div>
      </div>
    </section>
  );
}

export default DatosTrabajo;