import Token from '../utils/Token';
import IMercadoPago from './IMercadoPago';

export default class MercadoPago implements IMercadoPago {
  private token: Token | undefined;
  authToken(): Token {
    return new Token();
  }
  enviarPagamento(): void {
    this.token = this.authToken();
    console.log('Realizando pagamento via Mercado Pago');
  }
  receberPagamento(): void {
    console.log('Enviando pagamento via Mercado Pago');
  }
}
