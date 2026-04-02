import { Component } from '@angular/core';
import { Cliente } from '../model/cliente';

@Component({
  selector: 'app-login',
  templateUrl: './login.html'
})
export class Login {

  entrar(nome: string, email: string){
    let cliente = new Cliente();
    cliente.nome = nome;
    cliente.email = email;

    // salva cliente
    localStorage.setItem("cliente", JSON.stringify(cliente));

    // valida login
    if(email == "lucas.chung.lc@gmail.com" && nome == "lucas"){
      location.href = ""; // vitrine
    } else {
      location.href = "cadastro";
    }
  }
}