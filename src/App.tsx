import { useState, useEffect } from 'react';
import type { Bus } from './types/bus';
import { busService } from './services/busService';

function App() {
  const [buses, setBuses] = useState<Bus[]>([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  // Función para obtener buses con paginación
  const obtenerBuses = (pageNumber: number) => {
    busService.obtenerBuses(pageNumber)
      .then(data => {
        setBuses(data.content);
        setPage(data.number);
        setTotalPages(data.totalPages);
      })
      .catch(error => {
        console.error('Error:', error);
      });
  };

  // Función para ver detalles de un bus
  const verBus = (id: number) => {
    busService.obtenerBusPorId(id)
      .then(bus => {
        alert(`ID: ${bus.id}\nNúmero: ${bus.numerobus}\nPlaca: ${bus.placa}\nCaracterísticas: ${bus.caracteristicas}\nMarca: ${bus.marca}\nActivo: ${bus.activo ? 'Sí' : 'No'}`);
      })
      .catch(error => {
        console.error('Error:', error);
        alert('Error al obtener el bus');
      });
  };

  // Funciones de paginación
  const paginaAnterior = () => {
    if (page > 0) {
      obtenerBuses(page - 1);
    }
  };

  const paginaSiguiente = () => {
    if (page < totalPages - 1) {
      obtenerBuses(page + 1);
    }
  };

  // Ejecutar al cargar la página
  useEffect(() => {
    obtenerBuses(0);
  }, []);

  // Mostrar la lista de buses
  return (
    <div style={{ padding: '20px' }}>
      <h1>Lista de Buses</h1>
      
      <table border={1} cellPadding={10}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Número</th>
            <th>Placa</th>
            <th>Características</th>
            <th>Marca</th>
            <th>Activo</th>
            <th>Obtener por id</th>
          </tr>
        </thead>
        <tbody>
          {buses.map(bus => (
            <tr key={bus.id}>
              <td>{bus.id}</td>
              <td>{bus.numerobus}</td>
              <td>{bus.placa}</td>
              <td>{bus.caracteristicas}</td>
              <td>{bus.marca}</td>
              <td>{bus.activo ? 'Sí' : 'No'}</td>
              <td>
                <button onClick={() => verBus(bus.id)}>
                  Ver Detalles
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: '10px' }}>
        <button onClick={paginaAnterior} disabled={page === 0}>
          Anterior
        </button>
        <span style={{ margin: '0 10px' }}>
          Página {page + 1} de {totalPages}
        </span>
        <button onClick={paginaSiguiente} disabled={page === totalPages - 1}>
          Siguiente
        </button>
      </div>
    </div>
  );
}

export default App;
