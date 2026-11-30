import IMoto from './IMoto';
import IVehicle from './IVehicle';

export default class Moto implements IMoto, IVehicle {
  constructor(color: string, year: number, engine: number) {
    this.configurationMoto(color, year, engine);
  }
  startVehicle(): void {
    console.log('Ligando');
  }
  configurationMoto(color: string, year: number, engine: number): void {
    console.log(
      `Moto cor ${color}, ano ${year}, motor ${engine}
    `,
    );
    this.startVehicle();
  }
}
