import IPlatform from './IPlatform';

export default class Instragram implements IPlatform {
  constructor() {
    this.configureRMTP();
    console.log('Instagram: Transmissão iniciada');
  }
  configureRMTP(): void {
    this.authToken();
    console.log('Instagram: Configurando RMTP');
  }
  authToken(): void {
    console.log('Instagram: Validando o Canal');
  }
}
