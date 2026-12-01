import { Routes } from '@angular/router';
import { inicio } from './page/inicio/inicio';
import { Abogado } from './page/abogado/abogado';
import { Cliente } from './page/cliente/cliente';
import { Casos } from './page/casos/casos';

export const routes: Routes = [
    { path: '', component: inicio }, 
    { path: 'abogado', component: Abogado }, 
    { path: 'cliente', component: Cliente }, 
    { path: 'casos', component: Casos },
];
