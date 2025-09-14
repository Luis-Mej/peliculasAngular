import { ChangeDetectionStrategy, Component, Inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { ActorDTO } from '../../interface/actoresInterface';
@Component({
  selector: 'app-reporte-actores',
  imports: [],
  templateUrl: './reporte-actores.html',
  styleUrl: './reporte-actores.css'
})
export class ReporteActores {
  constructor(@Inject(MAT_DIALOG_DATA) public listaData: ActorDTO[]) {
    console.log('Mostrando actores desde el diálogo: ', listaData);
  }

  exportarPDF() {
    const DATA: any = document.getElementById('contenido');
    html2canvas(DATA).then((canvas) => {
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 190;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      pdf.addImage(imgData, 'PNG', 10, 10, imgWidth, imgHeight);
      pdf.save('listaActores.pdf');
    });
  }
}
