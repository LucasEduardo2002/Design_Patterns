export default class Vehicle {
  constructor(
    private color: string,
    private year: number,
    private engine: number,
    private seats: number,
    private doors: number,
  ) {}

  car(): void {
    console.log(
      `Criando carro ${this.color}, ${this.year}, ${this.engine}, ${this.seats}, ${this.doors}`,
    );

    this.startVehicle();
  }
  startVehicle(): void {
    console.log('Ligando os motores.');
  }

  motocycle(): void {
    console.log(`Criando carro ${this.color}, ${this.year}, ${this.engine}`);
    this.startVehicle();
  }
}
