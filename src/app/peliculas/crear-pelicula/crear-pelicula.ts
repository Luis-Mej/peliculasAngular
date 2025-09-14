import { ChangeDetectionStrategy, Component, inject, viewChild } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatAccordion, MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { Router, RouterOutlet } from '@angular/router';
import { peliculaDTO } from '../../interface/peliculaInterface';
import { PeliculaService } from '../../service/pelicula-service';
import { FormularioGenerico } from "../formulario-generico/formulario-generico";

@Component({
  selector: 'app-crear-pelicula',
  imports: [
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule, MatIconModule, ReactiveFormsModule,
    FormularioGenerico
],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './crear-pelicula.html',
  styleUrl: './crear-pelicula.css',
  providers: [provideNativeDateAdapter()],

})
export class CrearPelicula {

router = inject(Router);

private peliculasService = inject(PeliculaService);
peliculas: peliculaDTO[] = [];



guardarPosteoFormulario(pelicula:peliculaDTO){

  console.log('Posteo formulario:', pelicula);  
  this.peliculasService.crearPelicula(pelicula).subscribe(()=>{
    this.router.navigate(['/peliculas']);

  })
}


}

