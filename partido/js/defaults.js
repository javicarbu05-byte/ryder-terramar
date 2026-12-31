// Configuración inicial del torneo. Todo se puede cambiar desde la pantalla de admin.

export function configInicial() {
  // Jugadores reales (hándicap exacto).
  const lista = [
    ['Javi', 11.3, 'A'], ['Ignacio', 8.8, 'A'], ['Álvaro', 6.3, 'B'], ['Angela', 10, 'B'],
  ];
  const jugadores = lista.map(([nombre, hi, equipo], i) => ({ id: `p${i + 1}`, nombre, hi, equipo }));
  return {
    nombre: 'Partido Terramar',
    fecha: '',
    equipos: {
      A: { nombre: 'Javi & Ignacio', color: '#1f4fa8' },
      B: { nombre: 'Álvaro & Angela', color: '#b4162b' },
    },
    campo: {
      nombre: 'Club de Golf Terramar (Sitges)',
      // Tarjeta oficial del club (2023).
      par: [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 3, 4, 4, 4, 5, 5, 3, 4],
      si: [4, 8, 14, 10, 18, 12, 16, 2, 6, 1, 17, 13, 3, 9, 7, 11, 15, 5],
      metros: [364, 331, 148, 460, 285, 311, 166, 371, 467, 331, 144, 316, 388, 340, 465, 436, 153, 384],
      verificado: true,
      tee: 'amarillas',
      // Course rating y slope (tabla RFEG del recorrido CB02-6 Terramar, válida desde 07/09/2021).
      tees: {
        blancas: { nombre: 'Blancas', cr: 72.6, slope: 137 },
        amarillas: { nombre: 'Amarillas', cr: 70.7, slope: 133 },
        azules: { nombre: 'Azules', cr: 68.1, slope: 120 },
        rojas: { nombre: 'Rojas', cr: 66.4, slope: 119 },
      },
    },
    handicap: { activo: false, pctIndividual: 100, pctFourball: 90, pctStableford: 95 },
    jugadores,
    // Solo fourball (mejor + peor). Javi & Ignacio (20,1) vs Álvaro & Angela (16,3).
    grupos: [{ id: 'pt2', hora: '', a: ['p1', 'p2'], b: ['p3', 'p4'] }],
  };
}
