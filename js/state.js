/**
 * Slate Tickets - state.js
 * Gestor de estado centralizado y operaciones reactivas de filtrado
 * basado en persistencia local (localStorage).
 */

import { mockTickets } from './data/mock-tickets.js';

const STORAGE_KEY = 'crm_slate_tickets';

// Estado privado de la aplicación (Filtros activos, datos en memoria y suscriptores)
const _state = {
    tickets: [],
    filters: {
        search: '',
        status: 'Todos',
        priority: 'Todas'
    },
    listeners: []
};

export const appState = {
    // Inicializa el estado cargando desde localStorage o el mock inicial
    init() {
        try {
            const localData = localStorage.getItem(STORAGE_KEY);
            if (localData) {
                const parsed = JSON.parse(localData);
                _state.tickets = Array.isArray(parsed) ? parsed : [...mockTickets];
            } else {
                _state.tickets = [...mockTickets];
                this._persist();
            }
        } catch {
            _state.tickets = [...mockTickets];
            this._persist();
        }
    },

    // Devuelve una copia de todos los tickets (útil para vistas agregadas como Clientes)
    getAllTickets() {
        return [..._state.tickets];
    },

    // Devuelve los filtros actuales (Solo lectura)
    getFilters() {
        return { ..._state.filters };
    },

    /**
     * Actualiza los parámetros de filtrado y dispara la actualización de la UI
     * @param {Object} newFilters - Atributos a modificar en el filtro
     */
    setFilters(newFilters) {
        _state.filters = { ..._state.filters, ...newFilters };
        this._notify();
    },

    /**
     * Agrega un nuevo ticket al estado, persiste en localStorage y notifica
     * @param {Object} payload - Datos del formulario de creación
     */
    addTicket(payload) {
        const nextNumber = 1024 + _state.tickets.length + Math.floor(Math.random() * 90);
        const now = new Date().toISOString();

        const newTicket = {
            id: `TCK-${nextNumber}`,
            customer: {
                name: payload.customerName.trim(),
                company: payload.company.trim(),
                email: payload.email.trim()
            },
            subject: payload.subject.trim(),
            category: payload.category,
            status: 'Abierto',
            priority: payload.priority,
            createdAt: now,
            updatedAt: now
        };

        _state.tickets = [newTicket, ..._state.tickets];
        this._persist();
        this._notify();
        return newTicket;
    },

    /**
     * Aplica .filter() combinando búsqueda por texto, estado y prioridad
     * @returns {Array} Lista de tickets filtrados listos para renderizar
     */
    getFilteredTickets() {
        const { search, status, priority } = _state.filters;
        const query = search.toLowerCase().trim();

        return _state.tickets.filter(ticket => {
            const matchesStatus = status === 'Todos' || ticket.status === status;
            const matchesPriority = priority === 'Todas' || ticket.priority === priority;

            const matchesSearch = !query ||
                ticket.id.toLowerCase().includes(query) ||
                ticket.subject.toLowerCase().includes(query) ||
                ticket.customer.name.toLowerCase().includes(query) ||
                ticket.customer.company.toLowerCase().includes(query);

            return matchesStatus && matchesPriority && matchesSearch;
        });
    },

    /**
     * Utiliza .reduce() para generar métricas en tiempo real de los estados
     * @returns {Object} Contadores de estados analíticos
     */
    getTicketStats() {
        return _state.tickets.reduce((stats, ticket) => {
            stats.total++;
            if (ticket.status === 'Abierto') stats.abiertos++;
            if (ticket.status === 'En Progreso') stats.enProgreso++;
            if (ticket.status === 'Cerrado') stats.cerrados++;
            return stats;
        }, { total: 0, abiertos: 0, enProgreso: 0, cerrados: 0 });
    },

    /**
     * Registra un componente que quiere escuchar los cambios de estado (Patrón Observer)
     * @param {Function} callback - Función que se ejecuta al actualizar filtros o datos
     */
    subscribe(callback) {
        _state.listeners.push(callback);
    },

    // Guarda el estado actual en el almacenamiento local del navegador
    _persist() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(_state.tickets));
    },

    // Notifica a todos los componentes suscritos para que vuelvan a renderizarse
    _notify() {
        _state.listeners.forEach(callback => callback());
    }
};