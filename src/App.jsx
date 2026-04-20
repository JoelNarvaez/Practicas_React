import './App.css';

function App() {
  const nombre = "Joel Narvaez";
  const carrera = "Ing en Sistemas Computacionales";
  const edad = 21;

  const mensaje = edad >= 18 ? "Eres mayor de edad" : "Eres menor de edad";

  return (
    <div className="profile-container">
      <div className="profile-card">

        <div className="image-section">
          <img src="/imagenes/foto.png" alt="Mi foto" />
        </div>

        <div className="info-section">

          <div className="profile-header">
            <h2 className="profile-name">{nombre}</h2>
            <span className="profile-occupation">{carrera}</span>
          </div>

          <div className="details-grid">
            <div className="detail-box">
              <span className="detail-label">Edad</span>
              <span className="detail-value">{edad} 🙂</span>
            </div>

            <div className="detail-box">
              <span className="detail-label">País</span>
              <span className="detail-value">México</span>
            </div>
          </div>

          <p className="status-quote">
            {mensaje}
          </p>

        </div>
      </div>
    </div>
  );
}

export default App;