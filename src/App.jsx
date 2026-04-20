
import './App.css'

function App() {
  const nombre = "Joel Narvaez";
  const carrera = "Ing en Sistemas computacionales";
  const edad = 21;
  
  const mensaje = edad >= 18 ? "Eres mayor de edad" : "Eres menor de edad";
  
  return (
  <div
    style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
      backgroundColor: "#f2ede9", // Fondo arena suave de la imagen
      fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    }}
  >
    <div
      style={{
        display: "flex", // Activamos flexbox horizontal
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#ffffff",
        padding: "30px",
        borderRadius: "32px", // Bordes muy redondeados
        width: "550px", // Más ancho para el diseño horizontal
        boxShadow: "0px 15px 40px rgba(0,0,0,0.05)",
        gap: "30px", // Espacio entre imagen y textos
      }}
    >
      {/* Contenedor de la Imagen */}
      <div style={{ flexShrink: 0 }}>
        <img
          src="/imagenes/foto.png"
          alt="Mi foto"
          style={{
            width: "160px",
            height: "200px",
            borderRadius: "24px", // Bordes suaves tipo "Journal"
            objectFit: "cover",
            boxShadow: "0px 8px 20px rgba(0,0,0,0.1)",
          }}
        />
      </div>

      {/* Contenedor de la Información */}
      <div style={{ flexGrow: 1, textAlign: "left" }}>
        <h1
          style={{
            fontSize: "1.8rem",
            color: "#634d46", // Marrón oscuro de la referencia
            margin: "0 0 15px 0",
            fontWeight: "700",
          }}
        >
          {nombre}
        </h1>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div>
            <span style={{ 
              backgroundColor: "#fbc34a", // Amarillo mostaza
              color: "#fff", 
              padding: "4px 12px", 
              borderRadius: "20px", 
              fontSize: "0.75rem",
              fontWeight: "bold",
              display: "inline-block",
              marginBottom: "4px"
            }}>
              CARRERA
            </span>
            <p style={{ margin: 0, color: "#7a6f6a", fontSize: "1rem" }}>{carrera}</p>
          </div>

          <div>
            <span style={{ 
              backgroundColor: "#e8dfd8", // Color neutral suave
              color: "#634d46", 
              padding: "4px 12px", 
              borderRadius: "20px", 
              fontSize: "0.75rem",
              fontWeight: "bold",
              display: "inline-block",
              marginBottom: "4px"
            }}>
              EDAD
            </span>
            <p style={{ margin: 0, color: "#7a6f6a", fontSize: "1rem" }}>{edad} años</p>
          </div>
        </div>

        {/* Caja de mensaje estilo 'Set Intentions' */}
        <div
          style={{
            marginTop: "20px",
            padding: "12px 15px",
            backgroundColor: "#fdf8ec", // Fondo crema muy claro
            borderRadius: "16px",
            borderLeft: "4px solid #fbc34a",
            fontSize: "0.9rem",
            color: "#8c7e79",
            lineHeight: "1.4",
          }}
        >
          {mensaje}
        </div>
      </div>
    </div>
  </div>
);
}

export default App
