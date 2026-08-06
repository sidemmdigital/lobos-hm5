# Bitácora de Sesión — 2026-08-06

## Objetivo de la sesión

Fortalecer el control de asistencia, añadir seguridad y preparar el salto a una aplicación instalable.

## Trabajo completado

- Dashboard de asistencia en vivo.
- Últimos movimientos.
- Apertura automática desde QR.
- Usuarios autorizados con PIN.
- Panel administrativo de usuarios.
- Cambio de PIN.
- Activar/desactivar usuarios.
- Protección del backend.
- Responsable automático.
- Botón `CAPTURAR SIGUIENTE QR`.
- GitHub creado y Pages configurado.
- Repositorio: `sidemmdigital/lobos-hm5`.

## Resultado

El sistema web funciona y está protegido.

El límite actual es que el navegador externo no vuelve de forma confiable a la cámara al capturar el siguiente QR.

## Decisión técnica

Construir una PWA externa con cámara integrada y mantener Apps Script como backend.

## Archivos relevantes modificados

- `Menu.gs`
- `UsuariosAcceso.gs`
- `AdministrarAccesos.html`
- `ControlAsistenciaQR.gs`
- `ControlQR.html`
- `MotorCredenciales.gs`

## Estado

**Estable con respecto a asistencia y seguridad.**

## Próximo paso exacto

Preparar la versión oficial de la PWA, subirla a GitHub Pages y probar el flujo:

`Abrir app → iniciar sesión → escanear QR → registrar → capturar siguiente QR`
