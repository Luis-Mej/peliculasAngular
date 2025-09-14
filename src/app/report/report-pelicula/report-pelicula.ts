import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { peliculaDTO } from '../../interface/peliculaInterface';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

@Component({
  selector: 'app-report-pelicula',
  imports: [ MatButtonModule],
  templateUrl: './report-pelicula.html',
  styleUrl: './report-pelicula.css',
  changeDetection: ChangeDetectionStrategy.OnPush,

})
export class ReportPelicula {
      constructor(@Inject(MAT_DIALOG_DATA) public listaData:peliculaDTO[] ) {
      console.log('Mostrando peliculas desde el dialogo: ',listaData);
    }

      exportarPDF() {
      const DATA: any = document.getElementById('contenido');
      html2canvas(DATA).then((canvas) => { const imgData = canvas.toDataURL('image/png'); const pdf = new jsPDF('p', 'mm', 'a4'); const imgWidth = 190; const imgHeight = (canvas.height * imgWidth) / canvas.width; pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight); pdf.save('listaPeliculas.pdf'); });

  }
}

