/**
 * Slate Tickets - js/components/customers.js
 * Módulo para la administración y desglose semántico de cuentas corporativas.
 * Renderizado dinámico basado en la Fuente de Verdad de appState.
 */

import { appState } from '../state.js';

export function customersView() {
    const gridSection = document.createElement('section');
    gridSection.className = 'content-grid';
    gridSection.setAttribute('aria-label', 'Listado de cuentas corporativas');

    // 1. Obtenemos todos los tickets para no perder cuentas al filtrar en el panel
    const allTickets = appState.getAllTickets();

    // 2. Agrupamos los datos dinámicamente por empresa para no repetir información
    const clientMap = new Map();

    allTickets.forEach(ticket => {
        const companyName = ticket.customer.company;

        if (!clientMap.has(companyName)) {
            clientMap.set(companyName, {
                company: companyName,
                contact: ticket.customer.name,
                email: ticket.customer.email || `${companyName.toLowerCase().replace(/\s+/g, '')}@support.com`,
                tier: ticket.priority === 'Crítica' ? 'SOPORTE CRÍTICO 24/7' : 'Estándar SLA',
                activeTickets: 0
            });
        }

        if (ticket.status !== 'Resuelto' && ticket.status !== 'Cerrado') {
            const currentData = clientMap.get(companyName);
            currentData.activeTickets += 1;
            if (ticket.priority === 'Crítica') {
                currentData.tier = 'SOPORTE CRÍTICO 24/7';
            }
        }
    });

    if (clientMap.size === 0) {
        const noDataMessage = document.createElement('p');
        noDataMessage.className = 'card-text text-center padding-large';
        noDataMessage.textContent = 'No hay cuentas corporativas registradas en el sistema.';
        gridSection.appendChild(noDataMessage);
        return gridSection;
    }

    // 3. Iteramos sobre el mapa de clientes reales e inyectamos las tarjetas
    clientMap.forEach(account => {
        const article = document.createElement('article');
        article.className = 'content-card customer-card';

        article.innerHTML = `
            <h2 class="card-title-secondary">${account.company}</h2>

            <dl class="customer-dl">
                <p class="customer-row">
                    <dt class="customer-label">Contacto Principal:</dt>
                    <dd class="customer-value">${account.contact}</dd>
                </p>

                <p class="customer-row">
                    <dt class="customer-label">Correo Electrónico:</dt>
                    <dd class="customer-value--code">${account.email}</dd>
                </p>

                <p class="customer-row">
                    <dt class="customer-label">Nivel de Servicio:</dt>
                    <dd class="customer-badge">${account.tier}</dd>
                </p>

                <p class="customer-row customer-row--border">
                    <dt class="customer-label">Casos Abiertos:</dt>
                    <dd class="text-bold ${account.activeTickets > 0 ? 'text-warning' : 'text-success'}">
                        ${account.activeTickets} pendientes
                    </dd>
                </p>
            </dl>
        `;
        gridSection.appendChild(article);
    });

    return gridSection;
}