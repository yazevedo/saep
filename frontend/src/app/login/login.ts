import { Component } from '@angular/core';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.css'],
})
export class Login {
  usuario = '';
  senha = '';
  mensagem = '';

  constructor(private auth: AuthService) {}

  async fazerLogin() {
    const data = await this.auth.login(this.usuario, this.senha);
    if (data.token) {
      this.mensagem = 'Login realizado com sucesso!';
      // Redirecionar para home, se necessário
    } else {
      this.mensagem = data.erro || 'Usuário ou senha inválidos.';
    }
  }
}
