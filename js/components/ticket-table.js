/**
 * Slate Tickets - js/components/ticket-table.js
 * Grid de datos tabulares estructurado semánticamente bajo normas de accesibilidad.
 */

import { appState } from '../state.js';

export function ticketTable() {
    const tickets = appState.getFilteredTickets();

    const tableWrapper = document.createElement('article');
    tableWrapper.className = 'table-container-card';
    tableWrapper.setAttribute('aria-label', 'Listado maestro de tickets');

    if (tickets.length === 0) {
        tableWrapper.innerHTML = `
            <p class="card-text text-center padding-large">
                No se encontraron tickets que coincidan con los filtros aplicados.
            </p>
        `;
        return tableWrapper;
    }

    const table = document.createElement('table');
    table.innerHTML = `
        <thead>
            <tr>
                <th>ID</th>
                <th>Cliente / Empresa</th>
                <th>Asunto de Incidencia</th>
                <th>Categoría</th>
                <th>Estado</th>
                <th>Prioridad</th>
            </tr>
        </thead>
        <tbody></tbody>
    `;

    const tbody = table.querySelector('tbody');

    tickets.forEach(ticket => {
        const tr = document.createElement('tr');

        const statusClass = ticket.status === 'Abierto'
            ? 'text-danger'
            : ticket.status === 'En Progreso'
                ? 'text-warning'
                : 'text-success';

        const priorityClass = ticket.priority === 'Crítica' || ticket.priority === 'Alta'
            ? 'text-bold'
            : 'text-normal';

        tr.innerHTML = `
            <td><span class="crm-ticket-code">${ticket.id}</span></td>
            <td>
                <strong class="table-row-user">${ticket.customer.name}</strong>
                <span class="table-row-company">${ticket.customer.company}</span>
            </td>
            <td class="table-cell-subject">${ticket.subject}</td>
            <td><span class="table-cell-category">${ticket.category}</span></td>
            <td><span class="table-cell-status ${statusClass}">${ticket.status.toUpperCase()}</span></td>
            <td class="${priorityClass}">${ticket.priority}</td>
        `;
        tbody.appendChild(tr);
    });

    tableWrapper.appendChild(table);
    return tableWrapper;
}