import IAircraft from './interfaces/IAircraft';

export default class Drone implements IAircraft {
  startRoute(): void {
    this.wind();
    this.getCargo();
    console.log('Iniciando entrega de drone');
  }
  getCargo(): void {
    console.log('Buscando carga de drone');
  }
  wind(): void {
    console.log('Ventos as 25km, ventos ok!');
  }
}
