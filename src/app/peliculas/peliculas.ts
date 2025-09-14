import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterOutlet } from '@angular/router';
import { PeliculaService } from '../service/pelicula-service';
import { peliculaDTO } from '../interface/peliculaInterface';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { HttpClient } from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import * as FileSaver from 'file-saver';
import * as XLSX from 'xlsx';
import {
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { ReportPelicula } from '../report/report-pelicula/report-pelicula';
import { ReporteActores } from '../report/reporte-actores/reporte-actores';
import { ActorDTO } from '../interface/actoresInterface';
@Component({
  selector: 'app-peliculas',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterOutlet, RouterLink, MatProgressSpinnerModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './peliculas.html',
  styleUrls: ['./peliculas.css']
})

export class PeliculasComponent implements OnInit {

  private _snackBar = inject(MatSnackBar);
  private dialog = inject(MatDialog);
  durationInSeconds = 5;

  openDialog() {
    this.dialog.open(ReportPelicula,{
      width: '60%',
      height: '600px',
      data: this.peliculas
    })

  }

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action,{
      duration: this.durationInSeconds * 1000,
    });
  }

  private peliculasService = inject(PeliculaService);
  peliculas!: peliculaDTO[];
  private http = inject(HttpClient);
  url = "http://peliculasliceo.runasp.net/api/Peliculas";



  ngOnInit(): void {
    this.obtenerPeliculas();
  }

  obtenerPeliculas(){
    this.peliculasService.obtenerDatos().subscribe(peliculas => {
      console.log(peliculas);
      this.peliculas = peliculas;
    });
  }

  eliminarPelicula(id:number){
    console.log(`${id}`);
    this.peliculasService.eliminarPelicula(id).subscribe(()=>{
      this.obtenerPeliculas();
      this.openSnackBar('La película fue eliminada con éxito','Ok');
    });
  }

  public exportAsExcelFile(json: any[], fileName: string): void {
    const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(json);
    const workbook: XLSX.WorkBook = {
      Sheets: { data: worksheet },
      SheetNames: ['data'],
    };
    const excelBuffer: any = XLSX.write(workbook, {
      bookType: 'xlsx',
      type: 'array',
    });
    this.saveAsExcelFile(excelBuffer, fileName);
  }
  private saveAsExcelFile(buffer: any, fileName: string): void {
    const EXCEL_TYPE =
      'application/vnd.openxmlformatsofficedocument.spreadsheetml.sheet;charset=UTF-8';
    const EXCEL_EXTENSION = '.xlsx';
    const data: Blob = new Blob([buffer], { type: EXCEL_TYPE });
    FileSaver.saveAs(
      data,
      `${fileName}_${new Date().getTime()}${EXCEL_EXTENSION}`
    );
  }

  descargarExcel(){
    this.exportAsExcelFile(this.peliculas, 'listadoPeliculas')
  }
  //eliminarPelicula(id: number){
  //  return this.http.delete(`${this.url}/${id}`);
  // }

  abrirReporteActores() {
    const actores: ActorDTO[] = [
      { id: 1, nombre: 'Robert Downey Jr.', edad: 58, nacionalidad: 'EE.UU.', pelicula: 'Iron Man', personaje: 'Tony Stark' },
      { id: 2, nombre: 'Scarlett Johansson', edad: 39, nacionalidad: 'EE.UU.', pelicula: 'Black Widow', personaje: 'Natasha Romanoff' },
      { id: 3, nombre: 'Chris Hemsworth', edad: 40, nacionalidad: 'Australia', pelicula: 'Thor', personaje: 'Thor' },
      { id: 4, nombre: 'Gal Gadot', edad: 38, nacionalidad: 'Israel', pelicula: 'Wonder Woman', personaje: 'Diana Prince' },
      { id: 5, nombre: 'Leonardo DiCaprio', edad: 49, nacionalidad: 'EE.UU.', pelicula: 'Inception', personaje: 'Dom Cobb' },
    ];

    this.dialog.open(ReporteActores, {
      width: '900px',
      data: actores,
    });
  }
}
