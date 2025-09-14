import { AfterViewInit, ChangeDetectionStrategy, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { peliculaDTO } from '../../interface/peliculaInterface';
import { PeliculaService } from '../../service/pelicula-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-pelicula-admin',
  imports: [MatTableModule, MatPaginatorModule,
    MatButtonModule, RouterLink,
    MatProgressSpinnerModule,RouterOutlet, MatCardModule
  ],
  templateUrl: './pelicula-admin.html',
  styleUrl: './pelicula-admin.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeliculaAdmin implements AfterViewInit,OnInit{
  displayedColumns: string[] = ['Id', 'Pelicula', 'Descripcion', 'Poster', 'Accion'];
  dataSource = new MatTableDataSource<peliculaDTO>();
  peliculasService = inject(PeliculaService);
  pelicula!: peliculaDTO[];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  private _snackBar = inject(MatSnackBar);

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  ngOnInit(): void {
    this.obtenerTotalPeliculas();
  }
  

  obtenerTotalPeliculas(){
    this.peliculasService.obtenerDatos().subscribe((peliculas) =>{
      console.log(peliculas);
      this.dataSource.data=peliculas;
      console.log(this.dataSource.data);
    });
  }
  eliminarPelicula(id:number){
    console.log({id});
    this.peliculasService.eliminarPelicula(id).subscribe(() =>{
      this.obtenerTotalPeliculas();
      this.openSnackBar("La pelicula se elimino correctamente", "OK")
    });

  }

  durationInSeconds = 5;

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action,{
      duration: this.durationInSeconds * 1000,
    });
  }

}

/*import { AfterViewInit, ChangeDetectionStrategy, Component, inject, OnInit, ViewChild } from '@angular/core';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { peliculaDTO } from '../../interface/peliculaInterface';
import { PeliculaService } from '../../services/peliculas-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink, RouterOutlet } from '@angular/router';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-pelicula-admin',
  imports: [MatTableModule, MatPaginatorModule,
    MatButtonModule, RouterLink,
    MatProgressSpinnerModule,RouterOutlet, MatCardModule
  ],
  templateUrl: './pelicula-admin.html',
  styleUrl: './pelicula-admin.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PeliculaAdmin implements AfterViewInit,OnInit{
  displayedColumns: string[] = ['Id', 'Pelicula', 'Descripcion', 'Poster', 'Accion'];
  dataSource = new MatTableDataSource<peliculaDTO>();
  peliculasService = inject(PeliculasService);
  pelicula!: peliculaDTO[];

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  private _snackBar = inject(MatSnackBar);

  ngAfterViewInit() {
    this.dataSource.paginator = this.paginator;
  }

  ngOnInit(): void {
    this.obtenerTotalPeliculas();
  }
  

  obtenerTotalPeliculas(){
    this.peliculasService.obtenerDatos().subscribe((peliculas) =>{
      console.log(peliculas);
      this.dataSource.data=peliculas;
      console.log(this.dataSource.data);
    });
  }
  eliminarPelicula(id:number){
    console.log(${id});
    this.peliculasService.eliminarPelicula(id).subscribe(() =>{
      this.obtenerTotalPeliculas();
      this.openSnackBar("La pelicula se elimino correctamente", "OK")
    });

  }

  durationInSeconds = 5;

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action,{
      duration: this.durationInSeconds * 1000,
    });
  }

}*/
