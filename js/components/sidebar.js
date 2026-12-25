/**
 * Slate Tickets - js/components/sidebar.js
 * Vista unificada del panel de control que orquesta la composición de bloques.
 */

import { ticketStatus } from './ticket-status.js';
import { ticketFilter } from './ticket-filter.js';
import { ticketTable } from './ticket-table.js';

export function sidebar() {
    const viewFragment = document.createDocumentFragment();

    // 1. Encabezado interno de la vista
    const header = document.createElement('header');
    header.className = 'content-header';
    header.innerHTML = `
        <h1 class="content-title">Panel de Casos</h1>
        <p class="content-subtitle">Gestión operativa de incidencias técnicas y nivel de servicio en tiempo real.</p>
    `;
    viewFragment.appendChild(header);

    // 2. Componentes operativos
    viewFragment.appendChild(ticketStatus());
    viewFragment.appendChild(ticketFilter());
    viewFragment.appendChild(ticketTable());

    return viewFragment;
}