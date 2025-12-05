import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
// Use ReactiveFormsModule para um formulário mais robusto, é a prática recomendada no Angular
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router'; // Importar Router e ActivatedRoute
import { EnderecoService } from '../services/endereco.service';
import { EnderecoModel } from '../models/endereco.model';

// Importações do Angular Material:
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-formulario-endereco',
  templateUrl: './formulario-endereco.component.html',
  styleUrls: ['./formulario-endereco.component.css'],
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatInputModule,
    MatFormFieldModule,
    MatButtonModule,
    MatCardModule,
    MatToolbarModule
  ]
})
export class FormularioEnderecoComponent implements OnInit {
  enderecoForm!: FormGroup;
  isEdicao: boolean = false;
  enderecoId?: number;

  constructor(
    private fb: FormBuilder,
    private enderecoService: EnderecoService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.enderecoForm = this.fb.group({
      logradouro: ['', Validators.required],
      numero: ['', Validators.required],
      complemento: [''],
      bairro: ['', Validators.required],
      cep: ['', Validators.required],
      cidade: ['', Validators.required],
      estado: ['', Validators.required]
    });

    this.enderecoId = this.route.snapshot.params['id'];
    if (this.enderecoId) {
      this.isEdicao = true;
      this.enderecoService.buscarPorId(this.enderecoId).subscribe(endereco => {
        this.enderecoForm.patchValue(endereco);
      });
    }
  }

  salvar(): void {
    if (this.enderecoForm.valid) {
      const endereco: EnderecoModel = this.enderecoForm.value;

      if (this.isEdicao && this.enderecoId) {
        this.enderecoService.atualizar(this.enderecoId, endereco).subscribe(() => {
          this.router.navigate(['/enderecos']);
        });
      } else {
        this.enderecoService.criar(endereco).subscribe(() => {
          this.router.navigate(['/enderecos']);
        });
      }
    }
  }
}
