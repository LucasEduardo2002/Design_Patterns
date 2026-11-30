import NubankCard from './NubankCard';

export default class CreditCard extends NubankCard {
  override validade(): void {
    console.log('Verificando limite');
  }
}
