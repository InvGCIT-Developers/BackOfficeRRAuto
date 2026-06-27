# GCIT.BackOffice.RRauto

Backoffice (Angular 18 + Tailwind) para la API de **Retiros y Recargas**. Tema genérico blanco/negro (colores por site después).

## Stack
- Angular 18 **standalone** + **signals** + nuevo control flow (`@if`/`@for`).
- TailwindCSS.
- Auth por **JWT** (login como página de inicio); el token fija el site → cada usuario ve solo su empresa.

## Correr
```bash
cd C:\GCIT\GCIT.BackOffice.RRauto
npm install
npm start          # ng serve → http://localhost:4200
```
La API debe estar arriba en `https://localhost:7075` (ajusta `src/environments/environment.ts` si cambia el puerto).
El backend ya tiene **CORS** habilitado para `http://localhost:4200`.

## Primer uso
1. En el backend, aplica las migraciones (usuarios + worker) y arráncalo.
2. Crea el **primer usuario** (bootstrap, sin login) — desde el backend:
   `POST https://localhost:7075/api/auth/usuarios`
   `{ "nombres":"Admin","apellidos":"GCIT","nombreUsuario":"admin","clave":"admin123","siteCodigo":"GrupoCordialito" }`
3. Entra al backoffice con ese usuario.

## Estructura
```
src/app/
  core/        modelos, auth (signals), guard, interceptor, servicios HTTP
  shared/      estado-badge, paginador (reutilizables)
  layout/      shell (sidebar + topbar)
  features/    login, retiros, recargas, auditlogs, notificaciones, worker, usuarios
```

## Módulos
- **Retiros** — listado con filtros (estado, texto, fechas), badges de estado y **Reintentar** (cuando aplica).
- **Recargas** — listado.
- **Procesamiento** — pausar/reanudar, ventana horaria y parámetros (intervalo/lote/paralelo) por site.
- **Trazas** — llamadas al banco/wallet con request/response expandibles.
- **Correos** — cola de notificaciones.
- **Usuarios** — crear y listar (por empresa).
