import { Component, computed, OnInit, signal } from '@angular/core';
import { Menu } from '../../component/menu/menu';
import { Tabla } from '../../component/tabla/tabla';
import { Formulario } from '../../component/formulario/formulario';
import { ApiServiceTs } from '../../service/api-service.ts';

@Component({
  imports: [Menu, Tabla, Formulario],
  selector: 'app-casos',
  styleUrl: './casos.css',
  templateUrl: './casos.html',
})
export class Casos implements OnInit {
  data = signal<any[]>([]);
  abogados = signal<any[]>([]);
  clientes = signal<any[]>([]);
  vista: 'lista' | 'nuevo' | 'asignar' = 'lista';
  mensaje = signal<{ texto: string; tipo: string } | null>(null);

  // 1. Opciones dinámicas de Casos (para idasunto)
  opcionesCasos = computed(() =>
    this.data().map((c: any) => ({
      label: `${c.expediente} - ${c.descripcion}`,
      value: c.id,
    }))
  );

  // 2. Opciones dinámicas de Abogados (para idabogado)
  opcionesAbogados = computed(() =>
    this.abogados().map((a: any) => ({
      label: `${a.nombre} ${a.apellido}`,
      value: a.id,
    }))
  );

  opcionesClientes = computed(() =>
    this.clientes().map((c: any) => ({
      label: `${c.nombre} ${c.apellido}`,
      value: c.id,
    }))
  );

  camposCaso = computed(() => [
  { key: 'expediente', label: 'N° Expediente', type: 'text', required: true, placeholder: 'Ej. EXP-2026-001' },
  { key: 'fecha', label: 'Fecha de Inicio', type: 'date', required: true },
  { key: 'fechafin', label: 'Fecha de Finalización', type: 'date', required: true },
  { key: 'descripcion', label: 'Descripción', type: 'text', required: true, placeholder: 'Detalle del caso' },
  {
    key: 'estado',
    label: 'Estado',
    type: 'select',
    required: true,
    options: [
      { label: 'Abierto', value: 'Abierto' },
      { label: 'En proceso', value: 'En proceso' },
      { label: 'Cerrado', value: 'Cerrado' }
    ]
  },
  { key: 'idcliente', label: 'Cliente', type: 'select', required: true, options: this.opcionesClientes() }
]);

  // 4. Campos dinámicos para POST /despacho/casos_abogado (computed porque depende de las listas de la API)
  camposAsignacion = computed(() => [
    { key: 'idasunto', label: 'Caso / Expediente', type: 'select', required: true, options: this.opcionesCasos() },
    { key: 'idabogado', label: 'Abogado', type: 'select', required: true, options: this.opcionesAbogados() },
    { key: 'rol', label: 'Rol en el caso', type: 'text', required: true, placeholder: 'Ej. Abogado Titular / Defensa' },
    { key: 'fechaasignacion', label: 'Fecha de Asignación', type: 'date', required: true }
  ]);

  constructor(private ApiService: ApiServiceTs) {}

  ngOnInit(): void {
    this.cargar();
    this.cargarAbogados();
    this.cargarClientes();
  }

  cambiarVista(nuevaVista: 'lista' | 'nuevo' | 'asignar') {
    this.vista = nuevaVista;
  }

  cargar() {
    this.ApiService.getCasos().subscribe({
      next: (result) => {
        console.log('Casos:', result);
        this.data.set(result);
      },
      error: (err) => console.log(err)
    });
  }

  cargarAbogados() {
    this.ApiService.getAbogados().subscribe({
      next: (result) => this.abogados.set(result),
      error: (err) => console.log(err)
    });
  }

  cargarClientes() {
    this.ApiService.getClientes().subscribe({
      next: (result) => this.clientes.set(result),
      error: (err) => console.log(err)
    });
  }

  guardarCaso(datos: any) {
    this.ApiService.guardarCaso(datos).subscribe({
      next: () => {
        this.cargar();
        this.mostrarAlerta('¡Caso registrado con éxito!', 'alert alert-success');
        this.cambiarVista('lista');
      },
      error: (err) => {
        console.error(err);
        this.mostrarAlerta('Error al guardar el caso.', 'alert alert-danger');
      }
    });
  }

  guardarAsignacion(datos: any) {
    this.ApiService.asignarAbogadoCaso(datos).subscribe({
      next: () => {
        this.cargar();
        this.mostrarAlerta('¡Abogado asignado al caso correctamente!', 'alert alert-success');
        this.cambiarVista('lista');
      },
      error: (err) => {
        console.error(err);
        this.mostrarAlerta('Error al asignar el abogado.', 'alert alert-danger');
      }
    });
  }

  mostrarAlerta(texto: string, tipo: string) {
    this.mensaje.set({ texto, tipo });
    setTimeout(() => this.mensaje.set(null), 4000);
  }

  columnas = [
    { key: 'expediente', header: 'Expediente' },
    { key: 'descripcion', header: 'Descripción' },
    { key: 'estado', header: 'Estado' },
    { key: 'fecha_inicio', header: 'Fecha de Inicio' },
    { key: 'fecha_fin', header: 'Fecha de finalizacion' },
    { key: 'nombre_cliente', header: 'Nombre' },
    { key: 'apellido_cliente', header: 'Apellido' },
  ];
}