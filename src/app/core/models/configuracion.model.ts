export interface BancoConfig {
  nombre: string; baseUrlSecurity: string; baseUrlBanco: string; userName: string;
  password?: string; passwordConfigurado: boolean; webSite: string; agente: string;
  usuario: string; ipOverride?: string; authScheme: string;
  tokenVigenciaMinutos: number; timeoutSegundos: number; desdeBaseDatos: boolean;
}
export interface ReconciliacionConfig {
  intervaloInicialSegundos: number; intervaloMaximoSegundos: number;
  maxDuracionMinutos: number; maxIntentos: number; intervaloWorkerSegundos: number; lotePorCiclo: number;
}
export interface NotificacionesConfig {
  intervaloWorkerSegundos: number; lotePorCiclo: number; maxIntentos: number;
  intervaloReintentoSegundos: number; enviarCorreoRechazo: boolean;
}
export interface DataProtectionConfig { keysPath: string; requiereReinicio: boolean; }
export interface ConfiguracionBackoffice {
  banco: BancoConfig; reconciliacion: ReconciliacionConfig;
  notificaciones: NotificacionesConfig; dataProtection: DataProtectionConfig;
}
