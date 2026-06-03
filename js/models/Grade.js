export class Grade {
    constructor(id, courseId, midterm, final) {
        this.id = id;
        this.courseId = courseId;
        this.midterm = midterm;
        this.final = final;
        this.calculateAverage();
    }

    calculateAverage() {
        this.average = (this.midterm * 0.4) + (this.final * 0.6);
    }

    updateGrades(midterm, final) {
        this.midterm = midterm;
        this.final = final;
        this.calculateAverage();
    }
}
