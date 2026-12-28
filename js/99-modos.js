'use strict';
/* ============ Íconos de los modos de juego ============
   Uno por modo de MODES (70-ui): caja de 24×22 más el contorno, dibujados con las herramientas de siempre. Se ven al doble en la ventana de modos. */
const DIB_MODO = {
  tour() { // el globo, con un avión que le da la vuelta
    EB(2, 1, 19, 19, '#2f7fd0'); EB(3, 2, 15, 15, '#4aa6ee');
    PG([[5, 5], [9, 3], [12, 4], [11, 8], [8, 9], [7, 12], [4, 9]], '#5fc86a'); PG([[13, 10], [18, 8], [19, 13], [16, 17], [13, 14]], '#5fc86a');
    R(6, 5, 4, 1, '#a0eb8c'); R(14, 10, 4, 1, '#a0eb8c'); PG([[7, 15], [10, 15], [9, 18]], '#3fa052'); R(6, 3, 2, 1, '#dff4ff');
    for (const [x, y] of [[4, 17], [7, 15], [10, 13]]) R(x, y, 2, 1, '#fff'); // la estela
    PG([[11, 5], [25, -2], [20, 14], [16, 9]], INK); PG([[13, 5], [24, 0], [17, 7]], '#fff'); PG([[17, 7], [24, 0], [20, 11]], '#ffc94a');
  },
  ciudad() { // un plano desplegado con la marca de «acá»
    PG([[0, 12], [8, 9], [8, 19], [0, 22]], '#fff1cf'); PG([[8, 9], [16, 12], [16, 22], [8, 19]], '#e6cfa0'); PG([[16, 12], [24, 9], [24, 19], [16, 22]], '#fff1cf');
    L(1, 18, 8, 14, '#5ab8e8', 2); L(8, 14, 16, 18, '#4a9cc8', 2); R(18, 14, 4, 4, '#7fcf7a'); R(3, 13, 3, 2, '#7fcf7a');
    PG([[6, 8], [18, 8], [12, 18]], '#d8394a'); EB(5, 0, 14, 13, '#ff5a6a'); EB(8, 3, 8, 7, '#fff'); R(7, 2, 3, 1, '#ffc0c4'); R(10, 5, 1, 2, INK); R(13, 5, 1, 2, INK);
  },
  endless() { // el ocho acostado, con una llama porque cada vez va más rápido
    const aro = (x, c, l) => { EB(x, 7, 13, 13, c); EB(x + 1, 7, 10, 5, l); g.clearRect(x + 4, 11, 5, 5); };
    aro(0, '#ff9a3a', '#ffd86a'); aro(11, '#ff9a3a', '#ffd86a'); L(9, 11, 14, 16, '#fff3b0', 2);
    PG([[13, 7], [14, 3], [16, 5], [18, 0], [20, 4], [22, 3], [22, 8]], '#ff5a4a'); PG([[15, 8], [16, 6], [18, 4], [20, 8]], '#ffe07a');
  },
  zen() { // un gato dormido bajo la luna
    EB(15, 0, 7, 7, '#ffe9a0'); g.clearRect(14, -1, 5, 5);
    EB(1, 17, 22, 5, '#8a5ae0'); R(3, 18, 18, 1, '#b48af4');
    EB(4, 10, 17, 10, '#fff6e4'); EB(14, 11, 6, 6, '#f0a04a'); EB(2, 11, 9, 8, '#fff6e4'); PG([[2, 13], [3, 8], [6, 11]], '#fff6e4'); PG([[7, 11], [10, 8], [10, 13]], '#f0a04a');
    R(3, 15, 2, 1, INK); R(7, 15, 2, 1, INK); P(5, 16, '#ff8fa8'); L(11, 19, 19, 18, '#f0a04a', 2);
    R(3, 1, 4, 1, '#bfe8ff'); P(5, 2, '#bfe8ff'); P(4, 3, '#bfe8ff'); R(3, 4, 4, 1, '#bfe8ff');
  },
  rush() { // un jefe enojado, con cuernos
    PG([[1, 0], [6, 7], [2, 10], [0, 5]], '#fff1cf'); PG([[23, 0], [18, 7], [22, 10], [24, 5]], '#e6cfa0');
    EB(3, 4, 18, 17, '#a83ad0'); EB(4, 4, 14, 9, '#c866ee'); R(8, 5, 5, 1, '#f0b0ff');
    PG([[5, 9], [11, 12], [6, 14]], '#ffe07a'); PG([[19, 9], [13, 12], [18, 14]], '#ffe07a'); R(8, 12, 2, 2, INK); R(14, 12, 2, 2, INK);
    R(6, 16, 12, 3, INK); for (const x of [6, 9, 12, 15]) PG([[x, 16], [x + 3, 16], [x + 1.5, 19]], '#fff');
  }
};
const iconoModo = id => cache('modo' + id, () => S([24, 1], 22, DIB_MODO[id]));
