import { Component, EventEmitter, Input, Output, inject, OnChanges, SimpleChanges } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { peliculaDTO } from '../../interface/peliculaInterface';

@Component({
  selector: 'app-formulario-generico',
  standalone: true,
  imports: [
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    ReactiveFormsModule
  ],
  templateUrl: './formulario-generico.html',
  styleUrl: './formulario-generico.css'
})
export class FormularioGenerico implements OnChanges {
  @Output() posteoFormulario = new EventEmitter<peliculaDTO>();
  @Input() peliculaExistente: peliculaDTO | null = null;

  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    nombrePelicula: ['', [Validators.required]],
    descripcion: ['', [Validators.required]],
    poster: ['', [Validators.required]]
  });

  ngOnInit(): void {
    if (this.peliculaExistente) {
      this.form.patchValue(this.peliculaExistente);
    }
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['peliculaExistente'] && this.peliculaExistente) {
      this.form.patchValue(this.peliculaExistente);
    }
  }

  obtenerErrorCampoNombre(): string {
    let nombre = this.form.controls.nombrePelicula;
    if (nombre.hasError('required')) {
      return "El campo nombre es requerido";
    }
    if (nombre.hasError('maxlength')) {
      return "El campo máximo es 10";
    }
    return "";
  }

  guardarBaseDatos() {
    if (!this.form.valid) {
      return;
    };

    const pelicula = this.form.value as peliculaDTO;
    this.posteoFormulario.emit(pelicula);
  }
}
