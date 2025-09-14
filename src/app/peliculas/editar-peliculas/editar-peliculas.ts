import { ChangeDetectionStrategy, Component, OnInit, inject } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { peliculaDTO } from '../../interface/peliculaInterface';
import { PeliculaService } from '../../service/pelicula-service';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { FormularioGenerico } from "../formulario-generico/formulario-generico";
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-editar-pelicula',
  standalone: true,
  imports: [
    CommonModule,
    MatButtonModule,
    MatExpansionModule,
    MatIconModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    ReactiveFormsModule,
    FormularioGenerico,
    MatProgressSpinnerModule
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './editar-peliculas.html',
  styleUrl: './editar-peliculas.css',
  providers: [provideNativeDateAdapter()],
})
export class EditarPelicula implements OnInit {

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private peliculasService = inject(PeliculaService);

  id!: number;
  peliculaSeleccionada: peliculaDTO | null = null;

  ngOnInit(): void {
    // 👇 Obtenemos el ID de la URL
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    console.log(`ID de la película a editar: ${this.id}`);

    // 👇 Buscamos la película en el backend
    this.peliculasService.obtenerPeliculaId(this.id).subscribe((pelicula) => {
      console.log('Película encontrada:', pelicula);
      this.peliculaSeleccionada = pelicula;
    });
  }

  // 👇 Este método recibe lo emitido desde el formulario genérico
  guardarBaseDatos(pelicula: peliculaDTO) {
    this.peliculasService.actualizarPelicula(this.id, pelicula).subscribe(() => {
      console.log('Película actualizada correctamente');
      this.router.navigate(['/peliculas']);
    });
  }
}
