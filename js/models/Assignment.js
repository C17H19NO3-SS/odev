export class Assignment {
    constructor(id, courseId, title, dueDate, status = 'Devam Ediyor') {
        this.id = id;
        this.courseId = courseId;
        this.title = title;
        this.dueDate = dueDate;
        this.status = status;
    }
}
