import { Component, OnInit, signal } from '@angular/core';
import { Menu } from '../../component/menu/menu';
import { Tabla } from '../../component/tabla/tabla';
import { ApiServiceTs } from '../../service/api-service.ts';

@Component({
  imports: [Menu,Tabla],
  selector: 'app-abogado',
  styleUrl: './abogado.css',
  templateUrl: './abogado.html',
})

export class Abogado implements OnInit {
data = signal<any[]>([]); 
  lista=true; 
  mensaje = signal<{ texto: string; tipo: string } | null>(null); 
  
 
  constructor(private ApiService: ApiServiceTs){}; 
 
  ngOnInit(): void { 
    this.cargar(); 
  }   
 
  cargar(){   
    this.ApiService.getAbogados().subscribe({ 
      next: (result) => { 
        console.log(result); 
        this.data.set(result); 
      }, 
      error: (err) => { 
        console.log(err); 
      } 
}); 
}  
// 2. Definición simple de columnas (clave en el objeto vs Titulo a mostrar) 
columnas = [ 
{ key: 'nombre', header: 'Nombre' }, 
{ key: 'apellido', header: 'Apodo' }, 
{ key: 'telefono', header: 'Telefono' }, 
{ key: 'email', header: 'Email' }, 
]
}