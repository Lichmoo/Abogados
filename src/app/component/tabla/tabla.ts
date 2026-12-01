import { Component, input, TemplateRef } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tabla',
  styleUrl: './tabla.css',
  templateUrl: './tabla.html',
})
export class Tabla {
   // Entradas sencillas 
  data = input<any[]>([]);       // Arreglo con las filas 
  columns = input<any[]>([]);    // Arreglo con la configuración de columnas 
  actionTemplate = input<TemplateRef<any> | null>(null);   

}
