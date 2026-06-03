export default class Course {
    constructor(name) {
        this.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
        this.name = name;
    }
}