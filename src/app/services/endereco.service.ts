import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { EnderecoModel } from "../models/endereco.model";

@Injectable({
  providedIn: 'root'
})
export class EnderecoService {
  private apiUrl = 'http://localhost:8080/api/enderecos';

  constructor(private http: HttpClient) { }

    listarTodos(): Observable<EnderecoModel[]> {
    return this.http.get<EnderecoModel[]>(this.apiUrl);
  }

  buscarPorId(id: number): Observable<EnderecoModel> {
    return this.http.get<EnderecoModel>(`${this.apiUrl}/${id}`);
  }

  criar(endereco: EnderecoModel): Observable<EnderecoModel> {
    return this.http.post<EnderecoModel>(this.apiUrl, endereco);
  }

  atualizar(id: number, endereco: EnderecoModel): Observable<EnderecoModel> {
    return this.http.put<EnderecoModel>(`${this.apiUrl}/${id}`, endereco);
  }

  deleteEndereco(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
