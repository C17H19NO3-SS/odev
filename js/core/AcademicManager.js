import { StorageManager } from './Storage.js';
import { Course } from '../models/Course.js';
import { Assignment } from '../models/Assignment.js';
import { Grade } from '../models/Grade.js';

export class AcademicManager {
    constructor() {
        this.courses = this.loadData('courses', Course);
        this.assignments = this.loadData('assignments', Assignment);
        this.grades = this.loadData('grades', Grade);
    }

    loadData(key, ModelClass) {
        const data = StorageManager.get(key) || [];
        return data.map(item => {
            if (ModelClass === Course) {
                return new Course(item.id, item.name, item.instructor, Number(item.credit));
            }
            if (ModelClass === Assignment) {
                return new Assignment(item.id, item.courseId, item.title, item.dueDate, item.status);
            }
            if (ModelClass === Grade) {
                return new Grade(item.id, item.courseId, Number(item.midterm || 0), Number(item.final || 0));
            }
            return item;
        });
    }

    saveData() {
        StorageManager.set('courses', this.courses);
        StorageManager.set('assignments', this.assignments);
        StorageManager.set('grades', this.grades);
    }

    addCourse(course) {
        if (!(course instanceof Course)) {
            throw new Error('Geçersiz Ders nesnesi.');
        }
        this.courses.push(course);
        // Her ders eklendiğinde boş bir not nesnesi de oluşturulur
        const newGrade = new Grade(Date.now().toString(), course.id, 0, 0);
        this.grades.push(newGrade);
        this.saveData();
    }

    deleteCourse(id) {
        this.courses = this.courses.filter(c => c.id !== id);
        this.assignments = this.assignments.filter(a => a.courseId !== id);
        this.grades = this.grades.filter(g => g.courseId !== id);
        this.saveData();
    }

    addAssignment(assignment) {
        if (!(assignment instanceof Assignment)) {
            throw new Error('Geçersiz Ödev nesnesi.');
        }
        this.assignments.push(assignment);
        this.saveData();
    }

    toggleAssignmentStatus(id) {
        const assignment = this.assignments.find(a => a.id === id);
        if (assignment) {
            assignment.status = assignment.status === Assignment.STATUS_PENDING 
                ? Assignment.STATUS_COMPLETED 
                : Assignment.STATUS_PENDING;
            this.saveData();
        }
    }

    updateGrade(courseId, midterm, final) {
        const grade = this.grades.find(g => g.courseId === courseId);
        if (grade) {
            grade.updateGrades(Number(midterm), Number(final));
            this.saveData();
        }
    }

    calculateGPA() {
        let totalPoints = 0;
        let totalCredits = 0;

        this.courses.forEach(course => {
            const grade = this.grades.find(g => g.courseId === course.id);
            if (grade) {
                const point = this._calculatePoint(grade.average);
                totalPoints += point * course.credit;
                totalCredits += course.credit;
            }
        });

        return totalCredits === 0 ? 0 : (totalPoints / totalCredits).toFixed(2);
    }

    _calculatePoint(average) {
        if (average >= 90) return 4.0;
        if (average >= 85) return 3.5;
        if (average >= 80) return 3.0;
        if (average >= 75) return 2.5;
        if (average >= 70) return 2.0;
        if (average >= 65) return 1.5;
        if (average >= 60) return 1.0;
        if (average >= 50) return 0.5;
        return 0.0;
    }

    getAssignmentsByCourse(courseId) {
        return this.assignments.filter(a => a.courseId === courseId);
    }

    getAssignmentsByStatus(status) {
        return this.assignments.filter(a => a.status === status);
    }
}
