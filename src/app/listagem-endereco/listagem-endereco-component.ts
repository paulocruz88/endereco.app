// ... imports existentes ...

import {Component, OnInit} from '@angular/core';
import {RouterLink} from '@angular/router';
import {MatButtonModule} from '@angular/material/button';
import {MatTableModule} from '@angular/material/table';
import {CommonModule} from '@angular/common';
import {MatIconModule} from '@angular/material/icon';
import {EnderecoModel} from '../models/endereco.model';
import {EnderecoService} from '../services/endereco.service';

@Component({
  selector: 'app-listagem-endereco',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatTableModule,
    MatIconModule
  ],
  templateUrl: './listagem-endereco-component.html',
  styleUrls: [ './listagem-endereco.component.css' ]
})
export class ListagemEnderecoComponent implements OnInit {

  enderecos: EnderecoModel[] = [];
  // ADICIONADO: Define as colunas que serão exibidas na tabela Material
  displayedColumns: string[] = ['logradouro', 'bairro', 'cidadeEstado', 'cep', 'acoes'];

  constructor(private enderecoService: EnderecoService) { }

  ngOnInit(): void { this.carregarEnderecos(); }

  carregarEnderecos(): void {
    this.enderecoService.listarTodos().subscribe((data: EnderecoModel[]) => {
      this.enderecos = data;
    });
  }

  excluirEndereco(id?: number): void {
    if (id && confirm('Tem certeza que deseja excluir?')) {
      this.enderecoService.deleteEndereco(id).subscribe(() => {
        this.carregarEnderecos();
      });
    }
  }
}
