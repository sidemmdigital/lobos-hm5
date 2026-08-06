# Lobos HM5 Manager — Estado del Proyecto

**Fecha de corte:** 2026-08-06  
**Estado general:** En desarrollo activo  
**Fase actual:** Seguridad de asistencia completada; PWA en preparación  
**Repositorio:** `sidemmdigital/lobos-hm5`

## Resumen ejecutivo

Lobos HM5 Manager es un sistema administrativo construido con Google Forms, Google Sheets y Google Apps Script para gestionar inscripciones, participantes, pagos, responsivas, fotografías, credenciales, asistencia y control de accesos del campamento Lobos MH5.

## Módulos terminados

- Registro desde Google Forms.
- Sincronización con la hoja `PARTICIPANTES`.
- Generación automática de folios.
- Dashboard administrativo.
- Control de pagos.
- Recibos PDF.
- Responsivas PDF.
- Fotografías de participantes.
- Credenciales profesionales frente/reverso.
- QR inteligente por participante.
- Lista manual de asistencia.
- Control de entrada y salida.
- Dashboard de asistencia en vivo.
- Historial de movimientos.
- Usuarios autorizados mediante PIN.
- Panel administrativo de usuarios.
- Apertura automática del participante desde el QR.

## Módulos en desarrollo

### PWA / aplicación instalable

Estado actual:

- Cuenta GitHub creada: `sidemmdigital`.
- Repositorio creado: `lobos-hm5`.
- GitHub Pages configurado desde `main` y raíz.
- Primera PWA de prueba preparada.
- Pendiente consolidar la versión oficial con cámara integrada y flujo continuo.

## Últimos cambios estables

- Se añadió autenticación de personal mediante usuario y PIN.
- Se protegieron dashboard, búsqueda y registro de movimientos.
- Se añadió panel para crear, editar, desactivar y cambiar PIN.
- Se añadió botón `CAPTURAR SIGUIENTE QR`.
- Se confirmó que el QR abre correctamente al participante en la web app.
- Se confirmó que la versión segura solicita acceso al personal.

## Próximo objetivo

Construir y publicar la PWA oficial de Lobos HM5 con:

- cámara integrada;
- escaneo continuo;
- login con PIN;
- dashboard;
- ficha del participante;
- entrada y salida;
- retorno inmediato al lector para el siguiente QR;
- instalación en Android como aplicación.

## Regla para retomar el proyecto

Antes de continuar cualquier sesión:

1. Leer este archivo.
2. Leer `03_CHANGELOG.md`.
3. Leer la última bitácora dentro de `docs/sesiones/`.
4. Confirmar las versiones de los archivos que se modificarán.
