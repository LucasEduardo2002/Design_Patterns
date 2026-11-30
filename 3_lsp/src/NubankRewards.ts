import IPayment from './IPayment';

export default class NubankRewards implements IPayment {
  validade(): void {
    console.log('Verificando rewards');
  }
  collectPayment(): void {
    console.log('Pagar com rewards');
  }
}
