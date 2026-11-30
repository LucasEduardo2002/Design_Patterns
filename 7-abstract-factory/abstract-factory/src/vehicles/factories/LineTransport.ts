import Drone from '../aerial/Drone';
import IAircraft from '../aerial/interfaces/IAircraft';
import ILandVehicle from '../land/interfaces/ILandVehicle';
import Scooter from '../land/Scooter';
import ITransportFactory from './ITransportFactory';

export default class LineTransport implements ITransportFactory {
  createTransportVehicle(): ILandVehicle {
    return new Scooter();
  }
  createTransportAircraft(): IAircraft {
    return new Drone();
  }
}
