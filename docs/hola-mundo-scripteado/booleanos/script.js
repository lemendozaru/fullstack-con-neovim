let distancia = 200;
let combustible = 100;
let distanciaCondicion = distancia <= 200 && distancia >= 100;
let motorAveriado = false;

// Primera evaluación
if (motorAveriado || distancia > 200) {
  console.log('No se podrá llegar');
}

// Segunda evaluación
else if (distanciaCondicion && combustible >= 100) {
  console.log('Se podrá llegar');
}

// Tercera evaluación
else if (distancia < 100 && combustible >= 25) {
  console.log('Se podrá llegar');
}
