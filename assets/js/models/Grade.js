export default class Grade {
    constructor(courseId, midterm, final) {
        this.id = Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
        this.courseId = courseId;
        this.midterm = parseFloat(midterm);
        this.final = parseFloat(final);
        this.average = this.calculateAverage();
        this.letterGrade = this.calculateLetterGrade();
    }

    calculateAverage() {
        return (this.midterm * 0.4) + (this.final * 0.6);
    }

    calculateLetterGrade() {
        const avg = this.average;
        if (avg >= 90) return 'AA';
        if (avg >= 85) return 'BA';
        if (avg >= 80) return 'BB';
        if (avg >= 75) return 'CB';
        if (avg >= 65) return 'CC';
        if (avg >= 58) return 'DC';
        if (avg >= 50) return 'DD';
        if (avg >= 40) return 'FD';
        return 'FF';
    }
}