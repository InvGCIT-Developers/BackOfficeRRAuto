import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { ActualizarClaveUsuario, CrearUsuario, UsuarioDto } from '../models/usuario.model';

@Injectable({ providedIn: 'root' })
export class UsuariosService {
  private readonly http = inject(HttpClient);
  private readonly base = `${environment.apiUrl}/auth/usuarios`;

  listar(): Observable<UsuarioDto[]> {
    return this.http.get<UsuarioDto[]>(this.base);
  }

  crear(u: CrearUsuario): Observable<UsuarioDto> {
    return this.http.post<UsuarioDto>(this.base, u);
  }

  actualizarClave(id: number, input: ActualizarClaveUsuario): Observable<{ mensaje: string }> {
    return this.http.put<{ mensaje: string }>(`${this.base}/${id}/clave`, input);
  }
}
