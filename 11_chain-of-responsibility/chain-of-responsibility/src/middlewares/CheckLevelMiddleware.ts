import * as chalk from 'chalk';
import Middleware from './Middleware';

export default class CheckLevelMiddleware extends Middleware {
  public check(email: string, password: string): boolean {
    if (password === '123456') {
      console.log(chalk.yellow('Senha fraca, escolha uma senha mais forte'));

      return this.checkNext(email, password);
    }
    return this.checkNext(email, password);
  }
}
