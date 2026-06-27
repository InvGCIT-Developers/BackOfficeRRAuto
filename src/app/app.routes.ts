import { Routes } from '@angular/router';
import { adminGuard, authGuard, invitadoGuard } from './core/auth.guard';

export const routes: Routes = [
  {
    path: 'login',
    canActivate: [invitadoGuard],
    loadComponent: () => import('./features/login/login.component').then((m) => m.LoginComponent)
  },
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () => import('./layout/shell.component').then((m) => m.ShellComponent),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'retiros' },
      { path: 'retiros', loadComponent: () => import('./features/retiros/retiros.component').then((m) => m.RetirosComponent) },
      { path: 'pendientes', loadComponent: () => import('./features/pendientes/pendientes.component').then((m) => m.PendientesComponent) },
      { path: 'recargas', loadComponent: () => import('./features/recargas/recargas.component').then((m) => m.RecargasComponent) },
      { path: 'auditlogs', canActivate: [adminGuard], loadComponent: () => import('./features/auditlogs/auditlogs.component').then((m) => m.AuditlogsComponent) },
      { path: 'notificaciones', loadComponent: () => import('./features/notificaciones/notificaciones.component').then((m) => m.NotificacionesComponent) },
      { path: 'worker', loadComponent: () => import('./features/worker/worker.component').then((m) => m.WorkerComponent) },
      { path: 'usuarios', canActivate: [adminGuard], loadComponent: () => import('./features/usuarios/usuarios.component').then((m) => m.UsuariosComponent) },
      { path: 'configuracion', canActivate: [adminGuard], loadComponent: () => import('./features/configuracion/configuracion.component').then((m) => m.ConfiguracionComponent) },
      { path: 'topes', canActivate: [adminGuard], loadComponent: () => import('./features/topes/topes.component').then((m) => m.TopesComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];
