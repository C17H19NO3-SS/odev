import { ThemeManager } from '../core/Theme.js';

export class BaseUI {
    constructor(manager) {
        this.manager = manager;
        this.themeManager = new ThemeManager();
        this.initBase();
    }

    initBase() {
        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                this.themeManager.toggle();
            });
        }
    }

    // Helper to clear and show message if no data
    renderEmptyState(container, message) {
        container.innerHTML = `<p class="empty-state">${message}</p>`;
    }
}
