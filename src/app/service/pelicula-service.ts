import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { peliculaDTO } from '../interface/peliculaInterface';

@Injectable({
  providedIn: 'root'
})
export class PeliculaService {

  private http = inject(HttpClient);
  private apiUrl = "http://peliculasliceo.runasp.net/api/Peliculas";

  obtenerDatos(): Observable<peliculaDTO[]> {
    return this.http.get<peliculaDTO[]>(this.apiUrl);
  }

  crearPelicula(pelicula:peliculaDTO){
    return this.http.post(this.apiUrl, pelicula);

  }

  eliminarPelicula(id: number){
    return this.http.delete(`${this.apiUrl}/${id}`);
   }

  obtenerPeliculaId(id:number):Observable<peliculaDTO>{
      return this.http.get<peliculaDTO>(`${this.apiUrl}/${id}`);
   }

  actualizarPelicula(id: number, data: Partial<peliculaDTO>): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, data);
  }
}
// 'https://crudcrud.com/api/471a349a40544368ba7ea77a4f2f567e/peliculas';
