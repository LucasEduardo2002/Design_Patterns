import ICar from './ICar';
import IVehicle from './IVehicle';

export default class Car implements ICar, IVehicle {
  constructor(color: string, year: number, engine: number, seats: number) {
    this.configurationCar(color, year, engine, seats);
  }
  startVehicle(): void {
    console.log('Ligando');
  }
  configurationCar(
    color: string,
    year: number,
    engine: number,
    seats: number,
  ): void {
    console.log(
      `Carro cor ${color}, ano ${year}, motor ${engine} e ${seats} lugares`,
    );

    this.startVehicle();
  }
}
