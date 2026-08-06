# Contexto y Reglas de Trabajo

## Preferencias del usuario

- Entregar archivos completos para reemplazar.
- Evitar cambios línea por línea.
- Indicar claramente qué archivo reemplazar.
- No modificar módulos estables sin necesidad.
- Conservar diseño de credenciales ya aprobado.
- Probar por etapas.
- Mantener compatibilidad con Google Sheets y Apps Script.

## Reglas del proyecto

1. Antes de modificar un archivo, confirmar su versión actual.
2. Cada archivo nuevo debe incluir nombre y versión.
3. Cada cambio estable debe registrarse en el changelog.
4. Cada sesión debe cerrar con una bitácora.
5. No rehacer funciones ya probadas.
6. No cambiar posiciones visuales de credenciales salvo petición expresa.
7. La seguridad debe validarse en backend, no solo en HTML.
8. Toda interfaz móvil debe ser responsive.
9. La PWA no debe duplicar la lógica de negocio innecesariamente.
10. GitHub será la fuente de verdad para la PWA y la documentación.

## Forma de retomar

Mensaje recomendado:

> Padrino, continuemos Lobos HM5 desde la última bitácora. Lee `00_ESTADO_DEL_PROYECTO.md`, `03_CHANGELOG.md` y la sesión más reciente antes de proponer cambios.
