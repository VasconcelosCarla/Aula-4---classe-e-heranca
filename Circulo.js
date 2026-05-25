class Circulo extends Forma {

  constructor(x, y, cor, raio) {

    super(x, y, cor);

    this.raio = raio;

  }

  desenhar() {

    fill(this.cor);

    circle(
      this.x,
      this.y,
      this.raio * 2
    );

  }

}