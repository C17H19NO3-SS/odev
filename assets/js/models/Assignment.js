export default class Assignment {
    constructor(courseId, title, dueDate, status = 'Bekliyor') {
        this.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
        this.courseId = courseId;
        this.title = title;
        this.dueDate = dueDate;
        this.status = status; // 'Bekliyor' or 'Tamamlandı'
    }
}