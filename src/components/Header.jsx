function Header({ titulo, subtitulo, mostrarRegresar, onRegresar }) {
  return (
    <header className="app-header">
      {mostrarRegresar && (
        <button
          type="button"
          className="boton-regresar"
          onClick={onRegresar}
          aria-label="Regresar"
        >
          ←
        </button>
      )}

      <div>
        <div className="marca">TELMEX</div>

        {titulo && <h1>{titulo}</h1>}

        {subtitulo && <p>{subtitulo}</p>}
      </div>
    </header>
  );
}

export default Header;