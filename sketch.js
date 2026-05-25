var quadrado1;
var circulo1;

var chao;

function setup() {

  createCanvas(800, 400);

  quadrado1 = new Quadrado(
    200,
    50,
    "red",
    80
  );

  circulo1 = new Circulo(
    400,
    50,
    "blue",
    40
  );

  // CHÃO
  chao = new Retangulo(
    0,
    350,
    "green",
    800,
    50
  );

}

function draw() {

  background(220);

  // FÍSICA
  quadrado1.aplicarGravidade();
  circulo1.aplicarGravidade();

  // COLISÃO COM CHÃO
  if (
    quadrado1.y + quadrado1.tamanho >
    chao.y
  ) {

    quadrado1.y =
      chao.y - quadrado1.tamanho;

    quadrado1.velocidadeY = 0;

  }

  if (
    circulo1.y + circulo1.raio >
    chao.y
  ) {

    circulo1.y =
      chao.y - circulo1.raio;

    circulo1.velocidadeY = 0;

  }

  quadrado1.desenhar();
  circulo1.desenhar();

  chao.desenhar();

}