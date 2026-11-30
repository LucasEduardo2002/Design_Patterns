import IVehicleMoto from './IVehicleMoto';

export default class Moto implements IVehicleMoto {
  constructor(color: string, year: number, engine: number) {
    this.configure(color, year, engine);
  }
  startVeicle(): void {
    console.log('Ligando os motores.');
  }
  configure(color: string, year: number, engine: number): void {
    console.log(`Criando moto ${color}, ${year}, ${engine}`);

    this.startVeicle();
  }
}
