import NubankCard from './NubankCard';

export default class DebitCard extends NubankCard {
  override validade(): void {
    console.log('Validando se há saldo');
  }
}
