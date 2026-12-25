/**
 * Slate Tickets - js/main.js
 * Director de orquesta de la SPA. Inicializa el estado, maneja los eventos globales
 * e integra las vistas y el diálogo nativo de creación de tickets.
 */

import { appState } from './state.js';
import { sidebar } from './components/sidebar.js';
import { customersView } from './components/customers.js';

let viewContainer;

/**
 * Limpia el contenedor reactivo e inyecta la vista correspondiente al hash actual
 */
function renderDashboard() {
    if (!viewContainer) {
        viewContainer = document.getElementById('spa-view-container');
    }
    if (!viewContainer) return;

    viewContainer.innerHTML = '';

    const currentHash = window.location.hash || '#dashboard';

    // Actualiza el estado activo del menú lateral
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('nav-link--active', link.getAttribute('href') === currentHash);
    });

    if (currentHash === '#clientes') {
        // --- VISTA DE CLIENTES ---
        const header = document.createElement('header');
        header.className = 'content-header';
        header.innerHTML = `
            <h1 class="content-title">Cuentas y Clientes</h1>
            <p class="content-subtitle">Historial organizativo y niveles de servicio contratados (SLA).</p>
        `;
        viewContainer.appendChild(header);
        viewContainer.appendChild(customersView());
        return;
    }

    // --- VISTA DE TICKETS (#dashboard) ---
    viewContainer.appendChild(sidebar());
}

/**
 * Configura el diálogo nativo para crear tickets si existe en el DOM
 */
function initTicketDialog() {
    const openButton =
        document.getElementById('open-ticket-modal-btn') ||
        document.getElementById('open-ticket-dialog-btn') ||
        document.querySelector('[data-open-ticket-dialog]');
    const dialog =
        document.getElementById('ticket-dialog') ||
        document.querySelector('dialog.ticket-dialog');
    const closeButton =
        document.getElementById('close-ticket-modal-btn') ||
        document.getElementById('close-ticket-dialog-btn') ||
        dialog?.querySelector('[data-close-dialog]');
    const cancelButton = document.getElementById('cancel-ticket-btn');
    const form =
        document.getElementById('new-ticket-form') ||
        document.getElementById('ticket-form') ||
        dialog?.querySelector('form');

    if (!openButton || !dialog || !form) {
        console.warn('Ticket dialog: faltan nodos en el HTML', {
            openButton: Boolean(openButton),
            dialog: Boolean(dialog),
            form: Boolean(form)
        });
        return;
    }

    const closeDialog = () => {
        if (typeof dialog.close === 'function') {
            dialog.close();
        } else {
            dialog.removeAttribute('open');
        }
    };

    openButton.addEventListener('click', () => {
        if (typeof dialog.showModal === 'function') {
            dialog.showModal();
        } else {
            dialog.setAttribute('open', '');
        }
    });

    if (closeButton) {
        closeButton.addEventListener('click', closeDialog);
    }

    if (cancelButton) {
        cancelButton.addEventListener('click', closeDialog);
    }

    // Cerrar al hacer clic en el backdrop (fuera del formulario)
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog) {
            closeDialog();
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const formData = new FormData(form);
        const company = String(formData.get('company') || '').trim();
        const customerName = String(formData.get('customerName') || '').trim();
        const subject = String(formData.get('subject') || '').trim();

        if (!company || !customerName || !subject) return;

        appState.addTicket({
            customerName,
            company,
            email: String(formData.get('email') || '').trim(),
            subject,
            category: String(formData.get('category') || 'Infraestructura'),
            priority: String(formData.get('priority') || 'Media')
        });

        form.reset();
        closeDialog();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Inicializamos el estado persistente
    appState.init();

    // 2. Lógica para colapsar el sidebar en escritorio
    const sidebarElement = document.querySelector('.dash-sidebar');
    const toggleButton = document.querySelector('.sidebar-toggle-btn');
    if (sidebarElement && toggleButton) {
        toggleButton.addEventListener('click', () => {
            sidebarElement.classList.toggle('collapsed');
        });
    }

    // 3. Suscripción reactiva y enrutamiento por hash
    appState.subscribe(renderDashboard);
    window.addEventListener('hashchange', renderDashboard);
    renderDashboard();

    // 4. Búsqueda global en header
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            appState.setFilters({ search: e.target.value });
        });
    }

    // 5. Diálogo de nuevo ticket
    initTicketDialog();
});