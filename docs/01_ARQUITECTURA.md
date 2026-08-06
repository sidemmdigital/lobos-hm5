# Arquitectura de Lobos HM5 Manager

## Componentes principales

### Google Forms

Recibe las inscripciones del campamento.

### Google Sheets

Funciona como base operativa del sistema.

Hojas principales:

- `Información General`
- `PARTICIPANTES`
- `CONFIGURACIÓN`
- `LOGS`
- `DASHBOARD`
- `CREDENCIALES`
- `ASISTENCIAS`
- `ASISTENCIAS_QR`
- `USUARIOS_ACCESO` (oculta)

### Google Apps Script

Contiene la lógica administrativa, generación de documentos y backend de la aplicación web.

Módulos relevantes:

- `Config.gs`
- `Menu.gs`
- `Main.gs`
- `Utils.gs`
- `Folios.gs`
- `Mapping.gs`
- `Participantes.gs`
- `Triggers.gs`
- `Pagos.gs`
- `Responsivas.gs`
- `RecibosPago.gs`
- `Fotos.gs`
- `MotorCredenciales.gs`
- `Asistencias.gs`
- `ControlAsistenciaQR.gs`
- `UsuariosAcceso.gs`
- `ControlQR.html`
- `AdministrarAccesos.html`

### GitHub Pages

Alojará la PWA pública e instalable.

Arquitectura prevista:

`PWA en GitHub Pages → Google Apps Script → Google Sheets`

## Principios técnicos

- Apps Script conserva la lógica y los datos.
- La PWA actúa como interfaz móvil.
- El QR identifica al participante.
- El usuario autorizado se valida con PIN.
- Los PIN no se guardan en texto visible.
- Cada movimiento registra responsable y rol.
