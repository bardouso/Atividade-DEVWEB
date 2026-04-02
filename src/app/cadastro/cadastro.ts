import { Component } from '@angular/core';
import { Cliente } from '../model/cliente';

@Component({
  selector: 'app-cadastro',
  templateUrl: './cadastro.html'
})
export class Cadastro {

  cliente: Cliente = new Cliente();

  ngOnInit(){
    let json = localStorage.getItem("cliente");
    if(json != null){
      this.cliente = JSON.parse(json);
    }
  }

  salvar(telefone:string, documento:string, endereco:string){
    this.cliente.telefone = telefone;
    this.cliente.documento = documento;
    this.cliente.logradouro = endereco;

    localStorage.setItem("cliente", JSON.stringify(this.cliente));

    alert("Cadastro realizado!");
    location.href = "";
  }
}