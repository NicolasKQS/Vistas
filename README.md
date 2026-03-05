# Mockup React - Sistema de Mapeo de Ciberseguridad (AGETIC)

Este proyecto es **solo mockup visual** (sin backend ni base de datos), construido con **React + Vite**.

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre el enlace local que muestra Vite (normalmente `http://localhost:5173`).

## Build para despliegue

```bash
npm run build
npm run preview
```

La carpeta `dist/` es la que puedes subir a hosting estático.

## Contenido del mockup

- Login visual con selección de rol.
- Dashboard SOC con KPIs simulados.
- Apartados funcionales del sistema (vista UI).
- Definición sugerida de roles y permisos.

## Vistas incluidas

- `/login` acceso de usuarios por rol.
- `/dashboard` tablero principal SOC.
- `/ejecutivo` pantalla única para autoridades.
- `/alertas` centro de alertas priorizadas.
- `/notificaciones` seguimiento de avisos por canal.
- `/riesgo` matriz de riesgo por dominio.
- `/mapa` mapa de amenazas.
- `/activos` inventario de activos críticos.
- `/activos/detalle` ficha completa de activo crítico.
- `/usuarios` directorio operativo del SOC.
- `/inteligencia` fuentes de inteligencia de amenazas.
- `/vulnerabilidades` gestión de vulnerabilidades.
- `/incidentes` gestión de incidentes.
- `/incidentes/detalle` trazabilidad de caso con evidencias.
- `/ia` panel del motor IA/red neuronal.
- `/reportes` reportes y auditoría.
- `/reportes/impresion` plantilla de impresión/PDF.
- `/auditoria` bitácora de acciones y trazabilidad.
- `/continuidad` plan visual de continuidad operativa.
- `/estados` estados de UI (vacío, carga, error).
- `/roles` catálogo de roles y permisos.
- `/configuracion` parámetros y políticas.

## Vistas por rol

- `/rol/admin` perfil Administrador de Plataforma.
- `/rol/soc` perfil Analista SOC.
- `/rol/incidentes` perfil Gestor de Incidentes.
- `/rol/auditor` perfil Auditor de Cumplimiento.
- `/rol/ejecutivo` perfil Ejecutivo de Monitoreo.
- `/rol/infraestructura` perfil Operador de Infraestructura.
- `/rol/csirt` perfil Coordinador CSIRT.
- `/rol/observador` perfil Observador Institucional.

## Extras de UX añadidos

- Botón de **cerrar sesión** visible en panel lateral y barra superior.
- Accesos rápidos a vistas de rol desde login y módulo de roles.
- Onboarding rápido de 3 pasos en login.
- Matriz visual de permisos con checkboxes de referencia.
