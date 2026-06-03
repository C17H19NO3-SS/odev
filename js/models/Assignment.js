export class Assignment {
    static STATUS_PENDING = 'Devam Ediyor';
    static STATUS_COMPLETED = 'Tamamlandı';

    constructor(id, courseId, title, dueDate, status = Assignment.STATUS_PENDING) {
        if (!id || !courseId || !title) throw new Error('Eksik bilgi: ID, Ders ID veya Başlık.');
        this.id = id;
        this.courseId = courseId;
        this.title = title;
        this.dueDate = dueDate;
        this.status = status;
    }
}
