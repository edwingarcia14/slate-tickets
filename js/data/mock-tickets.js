/**
 * Slate Tickets - data/mock-tickets.js
 * Base de datos simulada y opciones de configuración estáticas para el control
 * de estados, prioridades y métricas operativas del panel de soporte.
 */

/**
 * @typedef {Object} Customer
 * @property {string} name - Nombre completo del cliente corporativo.
 * @property {string} company - Nombre de la empresa asociada.
 * @property {string} email - Correo electrónico de contacto directo.
 */

/**
 * @typedef {Object} Ticket
 * @property {string} id - Identificador alfanumérico único del caso (formato JetBrains Mono).
 * @property {Customer} customer - Datos anidados del cliente que reporta.
 * @property {string} subject - Resumen breve o asunto de la incidencia.
 * @property {string} category - Área técnica afectada (Seguridad, Infraestructura, etc.).
 * @property {string} status - Estado de resolución actual ('Abierto', 'En Progreso', 'Cerrado').
 * @property {string} priority - Nivel de urgencia operativa ('Baja', 'Media', 'Alta', 'Crítica').
 * @property {string} createdAt - Fecha y hora de apertura en formato ISO 8601.
 * @property {string} updatedAt - Fecha y hora de la última modificación en formato ISO 8601.
 */

/**
 * Colección inicial de tickets de soporte para simular la persistencia local.
 * Ideal para realizar operaciones complejas de arrays (.filter, .reduce, .map).
 * @type {Ticket[]}
 */
export const mockTickets = [
    {
        id: "TCK-1024",
        customer: {
            name: "Carlos Mendoza",
            company: "Apex Industries",
            email: "carlos.m@apex.com"
        },
        subject: "Fallo de conexión en API de facturación",
        category: "Integraciones",
        status: "Abierto",
        priority: "Alta",
        createdAt: "2026-07-08T10:30:00Z",
        updatedAt: "2026-07-09T14:15:00Z"
    },
    {
        id: "TCK-1025",
        customer: {
            name: "Ana Sofía Rossi",
            company: "Nova Retail",
            email: "arossi@novaretail.io"
        },
        subject: "Actualización de pasarela de pagos rechazada",
        category: "Finanzas",
        status: "En Progreso",
        priority: "Crítica",
        createdAt: "2026-07-09T08:00:00Z",
        updatedAt: "2026-07-09T11:45:00Z"
    },
    {
        id: "TCK-1026",
        customer: {
            name: "David Vance",
            company: "ByteCore Tech",
            email: "vance.d@bytecore.net"
        },
        subject: "Lentitud intermitente en servidor VPS Linux",
        category: "Infraestructura",
        status: "Cerrado",
        priority: "Media",
        createdAt: "2026-07-05T16:20:00Z",
        updatedAt: "2026-07-07T18:00:00Z"
    },
    {
        id: "TCK-1027",
        customer: {
            name: "Laura Schmidt",
            company: "Klaus Logistics",
            email: "l.schmidt@klaus.de"
        },
        subject: "Error de permisos en panel de administración",
        category: "Seguridad",
        status: "Abierto",
        priority: "Alta",
        createdAt: "2026-07-09T15:10:00Z",
        updatedAt: "2026-07-09T15:10:00Z"
    },
    {
        id: "TCK-1028",
        customer: {
            name: "Miguel Ortiz",
            company: "Soluciones Cloud S.A.",
            email: "mortiz@solucionescloud.cl"
        },
        subject: "Solicitud de backup histórico de base de datos",
        category: "Almacenamiento",
        status: "Cerrado",
        priority: "Baja",
        createdAt: "2026-07-01T09:00:00Z",
        updatedAt: "2026-07-03T12:00:00Z"
    }
];

/**
 * Listas maestras utilizadas para renderizar selectores y validar filtros en la UI.
 * @type {Object}
 * @property {string[]} statuses - Modos de estado disponibles para un ticket.
 * @property {string[]} priorities - Escala de criticidad admitida por el sistema.
 */
export const FILTER_OPTIONS = {
    statuses: ["Todos", "Abierto", "En Progreso", "Cerrado"],
    priorities: ["Todas", "Baja", "Media", "Alta", "Crítica"]
};
