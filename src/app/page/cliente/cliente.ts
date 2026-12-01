import { Component, OnInit, signal } from '@angular/core';
import { Menu } from '../../component/menu/menu';
import { Tabla } from '../../component/tabla/tabla';
import { ApiServiceTs } from '../../service/api-service.ts';
import { Formulario } from '../../component/formulario/formulario';

@Component({
  imports: [Menu, Tabla, Formulario], 
  selector: 'app-cliente',
  styleUrl: './cliente.css',
  templateUrl: './cliente.html',
})
export class Cliente implements OnInit {
  data = signal<any[]>([]);
  lista = true;
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  // 3. Los 4 campos exactos que pide tu API en "nuevo_cliente"
  camposCliente = [
    { key: 'nombre', label: 'Nombre', type: 'text', required: true, placeholder: 'Ej. Walter' },
    { key: 'apellido', label: 'Apellido', type: 'text', required: true, placeholder: 'Ej. White' },
    { key: 'telefono', label: 'Teléfono', type: 'text', required: true, placeholder: '7777-7777' },
    { key: 'email', label: 'Correo', type: 'email', required: true, placeholder: 'walter@mail.com' }
  ];

  constructor(private ApiService: ApiServiceTs) {}

  ngOnInit(): void {
    this.cargar();
  }

  // 4. El interruptor de la imagen que mandaste
  mostrar() {
    if (this.lista) {
      this.lista = false;
    } else {
      this.lista = true;
    }
  }

  cargar() {
    this.ApiService.getClientes().subscribe({
      next: (result) => this.data.set(result),
      error: (err) => console.log(err)
    });
  }

  // 5. Recibe los datos del formulario y los manda a la API
  guardarCliente(datos: any) {
    this.ApiService.guardarCliente(datos).subscribe({
      next: (res) => {
        this.cargar(); // Refresca la tabla con el nuevo cliente
        this.mensaje.set({
          texto: '¡Cliente guardado con éxito!',
          tipo: 'alert alert-success'
        });
        setTimeout(() => this.mensaje.set(null), 4000);
        this.mostrar(); // Regresa automáticamente a ver la tabla
      },
      error: (err) => {
        console.error(err);
        this.mensaje.set({
          texto: 'Error al guardar el cliente.',
          tipo: 'alert alert-danger'
        });
      }
    });
  }

  columnas = [
    { key: 'nombre', header: 'Nombre' },
    { key: 'apellido', header: 'Apellido' },
    { key: 'telefono', header: 'Teléfono' },
    { key: 'email', header: 'Email' },
  ];
}