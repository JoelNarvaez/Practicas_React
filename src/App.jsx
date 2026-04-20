import './App.css';
import Tarjeta from './Tarjeta';

const personas = [
  {
    nombre: 'Juan Perez',
    carrera: 'Ingenieria en Sistemas',
    edad: 17,
    imagen: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    nombre: 'Maria Gomez',
    carrera: 'Medicina',
    edad: 27,
    imagen: 'https://randomuser.me/api/portraits/women/1.jpg',
  },
  {
    nombre: 'Carlos Rodriguez',
    carrera: 'Derecho',
    edad: 22,
    imagen: 'https://randomuser.me/api/portraits/men/2.jpg',
  },
  {
    nombre: 'Ana Martinez',
    carrera: 'Arquitectura',
    edad: 19,
    imagen: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
];

function App() {
  return (
    <main className="app">
      <header className="app-header">
        <h1>Perfiles de Personas</h1>
      </header>
      <section className="tarjetas-container">
        {personas.map((persona) => (
          <Tarjeta
            key={persona.nombre}
            nombre={persona.nombre}
            carrera={persona.carrera}
            edad={persona.edad}
            imagen={persona.imagen}
          />
        ))}
      </section>
    </main>
  );
}

export default App;
