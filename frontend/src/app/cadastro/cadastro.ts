import { Component } from '@angular/core';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.html',
  styleUrls: ['./cadastro.css'],
})
export class Cadastro {
  nome = '';
  usuario = '';
  senha = '';
  mensagem = '';

  async cadastrar() {
    const res = await fetch('http://localhost:3001/api/cadastro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome: this.nome, usuario: this.usuario, senha: this.senha }),
    });
    const data = await res.json();
    if (data.sucesso) {
      this.mensagem = 'Cadastro realizado com sucesso!';
      this.nome = '';
      this.usuario = '';
      this.senha = '';
    } else {
      this.mensagem = data.erro || 'Erro ao cadastrar.';
    }
  }
}
