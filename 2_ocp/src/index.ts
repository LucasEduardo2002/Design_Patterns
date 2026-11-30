import TypeVehicle from './TypeVehicle';
import Car from './vehicles/Car';
import Moto from './vehicles/Moto';

const type = TypeVehicle.MOTOCYCLE;

let vehicle;

if (type === TypeVehicle.CAR) {
  vehicle = new Car('Preto', 2026, 2.0, 5, 4);
} else if (type === TypeVehicle.MOTOCYCLE) {
  vehicle = new Moto('Preto', 2026, 2.0);
}
