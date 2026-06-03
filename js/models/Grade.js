export class Grade {
    constructor(id, courseId, midterm = 0, final = 0) {
        if (!id || !courseId) throw new Error('Eksik bilgi: ID veya Ders ID.');
        this.id = id;
        this.courseId = courseId;
        this.updateGrades(midterm, final);
    }

    updateGrades(midterm, final) {
        if (midterm < 0 || midterm > 100 || final < 0 || final > 100) {
            throw new Error('Notlar 0 ile 100 arasında olmalıdır.');
        }
        this.midterm = midterm;
        this.final = final;
        this.calculateAverage();
    }

    calculateAverage() {
        this.average = (this.midterm * 0.4) + (this.final * 0.6);
    }
}
