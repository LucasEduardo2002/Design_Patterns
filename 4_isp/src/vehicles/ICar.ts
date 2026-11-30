export default interface ICar {
  configurationCar(
    color: string,
    year: number,
    engine: number,
    seats: number,
  ): void;
}
