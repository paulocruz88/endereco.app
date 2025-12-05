// src/app/app.routes.ts
import { Routes } from '@angular/router';
// @ts-ignore
import { ListagemEnderecoComponent } from './listagem-endereco/listagem-endereco-component';
import { FormularioEnderecoComponent } from './formulario-endereco/formulario-endereco.component';

export const routes: Routes = [
  // Redireciona a rota base ('/') para '/enderecos'
  { path: '', redirectTo: '/enderecos', pathMatch: 'full' },

  // Rota para a listagem de endereços
  { path: 'enderecos', component: ListagemEnderecoComponent },

  // Rota para criar um novo endereço (formulário)
  { path: 'enderecos/novo', component: FormularioEnderecoComponent },

  // Rota para editar um endereço existente, usando um parâmetro 'id' na URL
  { path: 'enderecos/editar/:id', component: FormularioEnderecoComponent }
];

