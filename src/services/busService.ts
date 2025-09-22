// Funciones para comunicarse con busapi
export const busService = {
  // Obtener buses con paginación
  obtenerBuses: (pageNumber: number) => {
    return fetch(`http://localhost:8080/busapi/bus?page=${pageNumber}&size=2`, {
      headers: {
        'Authorization': 'Basic ' + btoa('root:root')
      }
    })
    .then(response => response.json());
  },

  // Obtener un bus por id
  obtenerBusPorId: (id: number) => {
    return fetch(`http://localhost:8080/busapi/bus/${id}`, {
      headers: {
        'Authorization': 'Basic ' + btoa('root:root')
      }
    })
    .then(response => response.json());
  }
};