function Tarjeta({ nombre, carrera, edad, imagen }) {
  const esMayorDeEdad = edad >= 18;
  const mensaje = esMayorDeEdad ? 'Eres mayor de edad' : 'Eres menor de edad';

  return (
    <article className="profile-card">
      <div className="image-section">
        <img src={imagen} alt={`Foto de perfil de ${nombre}`} />
      </div>
      <div className="info-section">
        <header className="profile-header">
          <h2 className="profile-name">{nombre}</h2>
          <p className="profile-occupation">{carrera}</p>
        </header>
        <div className="details-grid">
          <div className="detail-box">
            <span className="detail-label">Edad</span>
            <span className="detail-value">{edad} años</span>
          </div>
        </div>
        <p className={`status-quote ${esMayorDeEdad ? 'is-adult' : 'is-minor'}`}>
          {mensaje}
        </p>
      </div>
    </article>
  );
}

export default Tarjeta;
