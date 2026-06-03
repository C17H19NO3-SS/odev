export class StorageManager {
    static get(key) {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    }
    static set(key, value) {
        localStorage.setItem(key, JSON.stringify(value));
    }
}
