export interface UsuarioDto {
  id: number;
  nombres: string;
  apellidos: string;
  nombreUsuario: string;
  siteCodigo: string;
  rol: 'Administrador' | 'Operador';
  activo: boolean;
  fechaCreacion: string;
}

export interface LoginResultado {
  token: string;
  expira: string;
  usuario: UsuarioDto;
}

export interface CrearUsuario {
  nombres: string;
  apellidos: string;
  nombreUsuario: string;
  clave: string;
  siteCodigo: string;
  rol: 'Administrador' | 'Operador';
}

export interface ActualizarClaveUsuario {
  nuevaClave: string;
}
