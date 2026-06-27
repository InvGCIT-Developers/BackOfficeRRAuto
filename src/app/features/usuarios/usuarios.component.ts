import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { UsuariosService } from '../../core/services/usuarios.service';
import { CrearUsuario, UsuarioDto } from '../../core/models/usuario.model';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [FormsModule, DatePipe],
  templateUrl: './usuarios.component.html'
})
export class UsuariosComponent {
  private readonly api = inject(UsuariosService);
  private readonly auth = inject(AuthService);
  readonly site = this.auth.siteCodigo;

  form: CrearUsuario = { nombres: '', apellidos: '', nombreUsuario: '', clave: '', siteCodigo: this.auth.siteCodigo() ?? '', rol: 'Operador' };
  readonly usuarios = signal<UsuarioDto[]>([]);
  readonly cargando = signal(false);
  readonly guardando = signal(false);
  readonly guardandoClave = signal(false);
  readonly msg = signal<string | null>(null);
  readonly ok = signal(false);
  readonly usuarioClave = signal<UsuarioDto | null>(null);
  readonly claveMsg = signal<string | null>(null);
  readonly claveOk = signal(false);
  nuevaClave = '';
  confirmarClave = '';

  constructor() { this.cargar(); }

  cargar(): void {
    this.cargando.set(true);
    this.api.listar().subscribe({
      next: (u) => { this.usuarios.set(u); this.cargando.set(false); },
      error: () => { this.cargando.set(false); }
    });
  }

  crear(): void {
    this.msg.set(null);
    this.guardando.set(true);
    this.api.crear(this.form).subscribe({
      next: () => {
        this.ok.set(true); this.msg.set('Usuario creado.');
        this.form = { nombres: '', apellidos: '', nombreUsuario: '', clave: '', siteCodigo: this.form.siteCodigo, rol: 'Operador' };
        this.guardando.set(false);
        this.cargar();
      },
      error: (e) => { this.ok.set(false); this.msg.set(e?.error?.error ?? 'No se pudo crear.'); this.guardando.set(false); }
    });
  }

  abrirCambioClave(usuario: UsuarioDto): void {
    this.usuarioClave.set(usuario);
    this.nuevaClave = '';
    this.confirmarClave = '';
    this.claveMsg.set(null);
  }

  cancelarCambioClave(): void {
    this.usuarioClave.set(null);
    this.nuevaClave = '';
    this.confirmarClave = '';
    this.claveMsg.set(null);
  }

  actualizarClave(): void {
    const usuario = this.usuarioClave();
    if (!usuario) return;

    this.claveOk.set(false);
    this.claveMsg.set(null);
    if (this.nuevaClave.length < 4) {
      this.claveMsg.set('La nueva clave debe tener al menos 4 caracteres.');
      return;
    }
    if (this.nuevaClave !== this.confirmarClave) {
      this.claveMsg.set('Las claves no coinciden.');
      return;
    }

    this.guardandoClave.set(true);
    this.api.actualizarClave(usuario.id, { nuevaClave: this.nuevaClave }).subscribe({
      next: (r) => {
        this.guardandoClave.set(false);
        this.claveOk.set(true);
        this.claveMsg.set(r.mensaje || 'Clave actualizada.');
        this.nuevaClave = '';
        this.confirmarClave = '';

        if (usuario.id === this.auth.usuario()?.id) this.auth.cerrarLocal();
      },
      error: (e) => {
        this.guardandoClave.set(false);
        this.claveOk.set(false);
        this.claveMsg.set(e?.error?.error ?? 'No se pudo actualizar la clave.');
      }
    });
  }
}
