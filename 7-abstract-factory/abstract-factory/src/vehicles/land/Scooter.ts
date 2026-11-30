import ILandVehicle from './interfaces/ILandVehicle';

export default class Scooter implements ILandVehicle {
  startRoute(): void {
    this.getCargo();
    console.log('Iniciando trajeto de scooter');
  }
  getCargo(): void {
    console.log('Pegando a carga na scooter');
  }
}
