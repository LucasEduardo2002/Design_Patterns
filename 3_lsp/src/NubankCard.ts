import IPayment from './IPayment';

export default abstract class NubankCard implements IPayment {
  validade(): void {
    console.log('Validando');
  }
  collectPayment(): void {
    console.log('pagamento concluido');
  }
}
