/**
 * Slate Tickets - js/components/ticket-status.js
 * Renderiza las tarjetas métricas utilizando CSS Grid y contadores analíticos.
 */

import { appState } from '../state.js';

export function ticketStatus() {
    const stats = appState.getTicketStats();

    const statsSection = document.createElement('section');
    statsSection.className = 'content-grid';
    statsSection.setAttribute('aria-label', 'Métricas operativas en tiempo real');

    statsSection.innerHTML = `
        <article class="content-card stat-card featured-card">
            <h2 class="card-title">Rendimiento Global</h2>
            <p class="card-text">Total de incidencias asignadas al agente en el ciclo actual.</p>
            <span class="metric-number">${stats.total}</span>
        </article>

        <article class="content-card stat-card">
            <h3 class="card-title-secondary">Casos Abiertos</h3>
            <p class="card-text">Tickets pendientes de asignación inicial o diagnóstico.</p>
            <span class="metric-number text-danger">${stats.abiertos}</span>
        </article>

        <article class="content-card stat-card">
            <h3 class="card-title-secondary">En Progreso</h3>
            <p class="card-text">Casos con técnicos asignados y solución en desarrollo.</p>
            <span class="metric-number text-warning">${stats.enProgreso}</span>
        </article>

        <article class="content-card stat-card">
            <h3 class="card-title-secondary">Resueltos</h3>
            <p class="card-text">SLA completado con confirmación de cierre por el cliente.</p>
            <span class="metric-number text-success">${stats.cerrados}</span>
        </article>
    `;

    return statsSection;
}