/**
 * Slate Tickets - js/components/ticket-filter.js
 * Barra de herramientas semántica para segmentar datos sin romper el flujo accesible.
 */

import { appState } from '../state.js';
import { FILTER_OPTIONS } from '../data/mock-tickets.js';

export function ticketFilter() {
    const currentFilters = appState.getFilters();

    const filtersForm = document.createElement('form');
    filtersForm.className = 'content-card filter-form';
    filtersForm.setAttribute('aria-label', 'Filtros de registros');

    // Estado
    const labelStatus = document.createElement('label');
    labelStatus.textContent = 'Estado: ';
    labelStatus.className = 'filter-label';
    labelStatus.setAttribute('for', 'filter-select-status');

    const selectStatus = document.createElement('select');
    selectStatus.id = 'filter-select-status';
    selectStatus.className = 'search-input filter-select';
    selectStatus.innerHTML = FILTER_OPTIONS.statuses
        .map(status => `<option value="${status}" ${currentFilters.status === status ? 'selected' : ''}>${status}</option>`)
        .join('');

    // Prioridad
    const labelPriority = document.createElement('label');
    labelPriority.textContent = 'Prioridad: ';
    labelPriority.className = 'filter-label';
    labelPriority.setAttribute('for', 'filter-select-priority');

    const selectPriority = document.createElement('select');
    selectPriority.id = 'filter-select-priority';
    selectPriority.className = 'search-input filter-select';
    selectPriority.innerHTML = FILTER_OPTIONS.priorities
        .map(prio => `<option value="${prio}" ${currentFilters.priority === prio ? 'selected' : ''}>${prio}</option>`)
        .join('');

    selectStatus.addEventListener('change', (e) => appState.setFilters({ status: e.target.value }));
    selectPriority.addEventListener('change', (e) => appState.setFilters({ priority: e.target.value }));

    filtersForm.appendChild(labelStatus);
    filtersForm.appendChild(selectStatus);
    filtersForm.appendChild(labelPriority);
    filtersForm.appendChild(selectPriority);

    return filtersForm;
}