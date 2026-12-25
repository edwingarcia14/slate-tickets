# 🎫 Slate Tickets | Sistema de Gestión de Tickets & Soporte Corporativo (SPA)

**Slate Tickets** es una plataforma web avanzada de una sola página (SPA) diseñada para la administración ágil de incidencias técnicas, control de niveles de servicio (SLA) y auditoría dinámica de cuentas corporativas en tiempo real. La aplicación implementa una arquitectura orientada a estados donde los flujos de datos son completamente unidireccionales, garantizando una consistencia absoluta en la interfaz sin redundancia de datos.

Este proyecto representa una pieza fundamental en mi portafolio de desarrollo, demostrando que es perfectamente viable construir interfaces reactivas, modulares y escalables utilizando **Vanilla JavaScript** puro, emulando los patrones arquitectónicos de librerías modernas como React.

## 🖼️ Vista Previa del Sitio

<p align="center">
  <img src="assets/img/slate-tickets.png" alt="Vista previa del Sistema de Gestión de Tickets" width="100%" />
</p>

## 🛠️ Tecnologías y Enfoque de Desarrollo

El sistema se diseñó bajo los paradigmas más estrictos del desarrollo frontend profesional, eliminando malas prácticas comunes y priorizando la semántica pura:

- **HTML5 Semántico Estricto & Accesibilidad Universal (A11y):** Cumplimiento absoluto de la regla de **CERO etiquetas genéricas (`<div>`)**. La estructura de la interfaz está construida mediante elementos puros nativos (`<header>`, `<main>`, `<aside>`, `<section>`, `<article>`, `<table>`, `<form>`, `<dialog>`), vinculados con roles estructurales y atributos ARIA para una navegación fluida en lectores de pantalla.
- **CSS3 Reactivo y Arquitectura Elástica:** Interfaz con estética *Dark-Premium* corporativa controlada mediante variables globales (`:root`). Todo el sistema es completamente responsivo, blindado contra desbordes horizontales desde `320px` hasta escritorio mediante layouts de Grid y Flexbox explícitos, `overflow-x: clip` en la estructura base y scroll lateral contenido exclusivamente dentro de la tabla de tickets.
- **Estado Centralizado (Single Source of Truth):** Implementación de una arquitectura reactiva centralizada en un único objeto de estado (`state.js`) con patrón Observer y persistencia en `localStorage` (con manejo de errores ante datos corruptos). Los componentes visuales no duplican datos locales; en su lugar, computan y transforman dinámicamente el estado global mediante estructuras nativas de JavaScript (`Map`, `.filter()`, `.reduce()`), asegurando sincronización instantánea entre vistas.

## ✨ Características Clave

- **Navegación SPA Eficiente:** Intercambio fluido de módulos mediante enrutamiento por hash (`#dashboard` y `#clientes`) sin recargar el navegador, manteniendo sincronizado el estado activo del menú lateral colapsable en escritorio y fijo en móvil/tablet.
- **Creación de Tickets con `<dialog>` Nativo:** Formulario modal accesible (activado desde el botón **+ Nuevo ticket** en el encabezado) que valida campos requeridos, genera identificadores únicos (`TCK-xxxx`), persiste los registros en `localStorage` y actualiza al instante las métricas, la tabla y las cuentas corporativas.
- **Agrupamiento y Cómputo Dinámico de Clientes:** La vista de cuentas corporativas procesa en tiempo real la totalidad de incidencias (`getAllTickets()`), sin verse afectada por los filtros del panel de tickets. Utilizando un `Map`, agrupa empresas, deduce su nivel de servicio SLA y computa el volumen exacto de casos pendientes.
- **Filtrado Reactivo Multiparámetro:** Barra de búsqueda global en el encabezado combinada con selectores de **Estado** y **Prioridad**, recalculando la tabla de datos de manera inmediata.
- **Seguimiento Visual de SLA:** Identificadores tipográficos y de color basados en utilidades semánticas (`.text-danger`, `.text-warning`, `.text-success`) para diagnosticar de un vistazo la gravedad de los tickets abiertos.

## 🗂️ Estructura del Proyecto

La arquitectura del repositorio sigue una separación de conceptos modular, clara y fácil de mantener:

```text
slate-tickets/
├── assets/                     # Recursos estáticos (Logos, avatar e imágenes)
├── css/
│   └── style.css               # Variables de tema, utilidades globales y media queries elásticas
├── js/                         # Lógica de la SPA estructurada en ES Modules
│   ├── components/             # Componentes funcionales encargados del renderizado semántico
│   │   ├── customers.js        # Procesamiento dinámico y tarjetas de cuentas corporativas
│   │   ├── sidebar.js          # Orquestador de la vista del panel de control
│   │   ├── ticket-filter.js    # Controles semánticos de filtrado interactivo
│   │   ├── ticket-status.js    # Bloque métrico de rendimiento y analíticas del ciclo
│   │   └── ticket-table.js     # Rejilla tabular indexada con datos de soporte
│   ├── data/
│   │   └── mock-tickets.js     # Set de datos iniciales del CRM y diccionarios de configuración
│   ├── state.js                # Orquestador del estado centralizado y persistencia en localStorage
│   └── main.js                 # Router dinámico, eventos globales y manejo del diálogo nativo
├── index.html                  # Contenedor raíz, esqueleto semántico maestro y <dialog> de tickets
├── LICENSE                     # Licencia del proyecto (MIT)
└── README.md                   # Documentación técnica del repositorio
```

## 🔮 Vistas del Sistema Incorporadas

* **📊 Panel de Control (Dashboard):** Espacio integrado que consolida las métricas operativas del agente (Total, Casos abiertos, En Progreso, Resueltos), la barra de filtrado rápido y el listado general de incidencias bajo un contenedor con scroll independiente.
* **👥 Cuentas Corporativas:** Sección analítica dedicada a desglosar el estado de los clientes, mostrando de manera dinámica sus canales de contacto, contratos de nivel de servicio asignados y el número preciso de casos que requieren atención inmediata.

## 💡 Cómo Ejecutar el Proyecto

1. Clona este repositorio en tu máquina local de desarrollo.
2. Al estar construido con JavaScript Modular nativo (`import`/`export`), requiere ser ejecutado a través de un protocolo HTTP. Inicia el proyecto usando un servidor local, por ejemplo:
   - Extensión **Live Server** en VS Code.
   - O desde terminal: `python3 -m http.server 8080`.
3. Accede a la dirección local provista y navega de forma interactiva por los flujos del sistema.

## 📝 Licencia

Este proyecto se distribuye bajo la Licencia MIT. Para mayor información, consulta el archivo [LICENSE](LICENSE).

---
<p align="center">
  <img src="assets/brand/logo.png" alt="Sello Many" width="45" />
  <br />
  <sub><b>Desarrollado por Edwin García</b> | 2026</sub>
</p>