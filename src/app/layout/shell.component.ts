import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from '../core/auth.service';

interface NavItem { ruta: string; label: string; icono: string; }

@Component({
  selector: 'app-shell',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './shell.component.html'
})
export class ShellComponent {
  private readonly auth = inject(AuthService);
  readonly usuario = this.auth.usuario;
  readonly site = this.auth.siteCodigo;
  readonly esAdministrador = this.auth.esAdministrador;
  readonly nav = signal<NavItem[]>([
    { ruta: 'retiros', label: 'Retiros', icono: '↑' },
    { ruta: 'recargas', label: 'Recargas', icono: '↓' },
    { ruta: 'worker', label: 'Procesamiento', icono: '⚙' },
    { ruta: 'auditlogs', label: 'Trazas', icono: '≣' },
    { ruta: 'notificaciones', label: 'Correos', icono: '✉' },
    { ruta: 'usuarios', label: 'Usuarios', icono: '☺' }
    ,{ ruta: 'configuracion', label: 'Configuracion', icono: '*' },
    { ruta: 'pendientes', label: 'Pendientes', icono: '!' },
    { ruta: 'topes', label: 'Topes', icono: '$' }
  ])();

  salir(): void {
    void this.auth.logout();
  }
}
