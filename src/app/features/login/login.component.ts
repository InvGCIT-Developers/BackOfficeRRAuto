import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.component.html'
})
export class LoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  usuario = '';
  clave = '';
  readonly cargando = signal(false);
  readonly error = signal<string | null>(null);

  async entrar(): Promise<void> {
    this.error.set(null);
    this.cargando.set(true);
    try {
      await this.auth.login(this.usuario.trim(), this.clave);
      await this.router.navigateByUrl('/retiros');
    } catch (e: any) {
      this.error.set(e?.error?.error ?? 'No se pudo iniciar sesión. Verifica tus datos.');
    } finally {
      this.cargando.set(false);
    }
  }
}
