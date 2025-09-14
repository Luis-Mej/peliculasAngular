import { Routes } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Lugar } from './lugar/lugar';
import { PeliculasComponent } from './peliculas/peliculas';
import { PaginaNoEncontrada } from './pagina-no-encontrada/pagina-no-encontrada';
import { CrearPelicula } from './peliculas/crear-pelicula/crear-pelicula';
import { EditarPelicula } from './peliculas/editar-peliculas/editar-peliculas';

export const routes: Routes = [
  {path:'inicio', component: Inicio},
  {path:'lugar', component: Lugar},
  {path:'peliculas', component: PeliculasComponent},
  {path:'', component:PaginaNoEncontrada},
  {path:'peliculas/crearPelicula', component: CrearPelicula},
  {path:'peliculas/editarPelicula/:id', component: EditarPelicula},
];
