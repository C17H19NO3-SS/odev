import { StorageManager } from './Storage.js';

export class ThemeManager {
    constructor() {
        this.theme = StorageManager.get('theme') || 'light';
        this.applyTheme();
    }
    toggle() {
        this.theme = this.theme === 'light' ? 'dark' : 'light';
        StorageManager.set('theme', this.theme);
        this.applyTheme();
    }
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.theme);
    }
}
