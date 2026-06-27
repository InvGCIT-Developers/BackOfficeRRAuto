import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginResultado, UsuarioDto } from './models/usuario.model';

const STORAGE_KEY = 'gcit.rr.sesion';

/** Sesión persistida en localStorage. */
interface SesionGuardada {
  token: string;
  expira: string;
  usuario: UsuarioDto;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);
  private readonly base = environment.apiUrl;

  // Estado reactivo con signals.
  private readonly _sesion = signal<SesionGuardada | null>(this.leerSesion());

  readonly usuario = computed(() => this._sesion()?.usuario ?? null);
  readonly siteCodigo = computed(() => this._sesion()?.usuario.siteCodigo ?? null);
  readonly esAdministrador = computed(() => this._sesion()?.usuario.rol === 'Administrador');
  readonly autenticado = computed(() => this._sesion() !== null && !this.expirado());

  token(): string | null {
    return this._sesion()?.token ?? null;
  }

  async login(usuario: string, clave: string): Promise<void> {
    const r = await firstValueFrom(
      this.http.post<LoginResultado>(`${this.base}/auth/login`, { usuario, clave })
    );
    const sesion: SesionGuardada = { token: r.token, expira: r.expira, usuario: r.usuario };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(sesion));
    this._sesion.set(sesion);
  }

  async logout(): Promise<void> {
    try {
      if (this.token()) await firstValueFrom(this.http.post(`${this.base}/auth/logout`, {}));
    } catch {
      /* best-effort */
    }
    this.cerrarLocal();
  }

  /** Limpia la sesión local y manda al login (lo usa el interceptor en 401). */
  cerrarLocal(): void {
    localStorage.removeItem(STORAGE_KEY);
    this._sesion.set(null);
    this.router.navigateByUrl('/login');
  }

  private expirado(): boolean {
    const s = this._sesion();
    return !s || new Date(s.expira).getTime() <= Date.now();
  }

  private leerSesion(): SesionGuardada | null {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SesionGuardada) : null;
    } catch {
      return null;
    }
  }
}
