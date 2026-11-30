import { Routes } from '@angular/router';

import { Registros } from './pages/registros/registros';
import { RegistroForm } from './pages/registro-form/registro-form';
import { RegistroDetalle } from './pages/registro-detalle/registro-detalle';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'registros',
    pathMatch: 'full'
  },
  {
    path: 'registros',
    component: Registros
  },
  {
    path: 'registros/nuevo',
    component: RegistroForm
  },
  {
    path: 'registros/:id/editar',
    component: RegistroForm
  },
  {
    path: 'registros/:id',
    component: RegistroDetalle
  },
  {
    path: '**',
    redirectTo: 'registros'
  }
];