export default class StorageService {
    // --- COURSE METHODS ---
    static getCourses() {
        return JSON.parse(localStorage.getItem('courses')) || [];
    }

    static addCourse(course) {
        const courses = this.getCourses();
        courses.push(course);
        localStorage.setItem('courses', JSON.stringify(courses));
    }

    static deleteCourse(id) {
        let courses = this.getCourses();
        courses = courses.filter(c => c.id !== id);
        localStorage.setItem('courses', JSON.stringify(courses));
        
        // CASCADE DELETE: Delete associated assignments and grades
        let assignments = this.getAssignments();
        assignments = assignments.filter(a => a.courseId !== id);
        localStorage.setItem('assignments', JSON.stringify(assignments));
        
        let grades = this.getGrades();
        grades = grades.filter(g => g.courseId !== id);
        localStorage.setItem('grades', JSON.stringify(grades));
    }

    // --- ASSIGNMENT METHODS ---
    static getAssignments() {
        return JSON.parse(localStorage.getItem('assignments')) || [];
    }

    static addAssignment(assignment) {
        const assignments = this.getAssignments();
        assignments.push(assignment);
        localStorage.setItem('assignments', JSON.stringify(assignments));
    }

    static deleteAssignment(id) {
        let assignments = this.getAssignments();
        assignments = assignments.filter(a => a.id !== id);
        localStorage.setItem('assignments', JSON.stringify(assignments));
    }

    static updateAssignmentStatus(id, status) {
        const assignments = this.getAssignments();
        const index = assignments.findIndex(a => a.id === id);
        if (index !== -1) {
            assignments[index].status = status;
            localStorage.setItem('assignments', JSON.stringify(assignments));
        }
    }

    // --- GRADE METHODS ---
    static getGrades() {
        const rawGrades = JSON.parse(localStorage.getItem('grades')) || [];
        // Map raw objects to ensure legacy data gets the letterGrade calculated
        return rawGrades.map(g => {
            if (!g.letterGrade) {
                // Manually calculate letterGrade for old data
                let letterGrade = 'FF';
                if (g.average >= 90) letterGrade = 'AA';
                else if (g.average >= 85) letterGrade = 'BA';
                else if (g.average >= 80) letterGrade = 'BB';
                else if (g.average >= 75) letterGrade = 'CB';
                else if (g.average >= 65) letterGrade = 'CC';
                else if (g.average >= 58) letterGrade = 'DC';
                else if (g.average >= 50) letterGrade = 'DD';
                else if (g.average >= 40) letterGrade = 'FD';
                g.letterGrade = letterGrade;
            }
            return g;
        });
    }

    static addGrade(grade) {
        const grades = this.getGrades();
        // Allow only one grade entry per course. If exists, overwrite.
        const filteredGrades = grades.filter(g => g.courseId !== grade.courseId);
        filteredGrades.push(grade);
        localStorage.setItem('grades', JSON.stringify(filteredGrades));
    }

    static deleteGrade(id) {
        let grades = this.getGrades();
        grades = grades.filter(g => g.id !== id);
        localStorage.setItem('grades', JSON.stringify(grades));
    }

    // --- DATA IMPORT / EXPORT ---
    static exportData() {
        const data = {
            courses: this.getCourses(),
            assignments: this.getAssignments(),
            grades: this.getGrades()
        };
        return JSON.stringify(data, null, 2);
    }

    static importData(jsonData) {
        try {
            const data = JSON.parse(jsonData);
            if (data.courses && Array.isArray(data.courses)) {
                localStorage.setItem('courses', JSON.stringify(data.courses));
            }
            if (data.assignments && Array.isArray(data.assignments)) {
                localStorage.setItem('assignments', JSON.stringify(data.assignments));
            }
            if (data.grades && Array.isArray(data.grades)) {
                localStorage.setItem('grades', JSON.stringify(data.grades));
            }
            return true;
        } catch (error) {
            console.error('Veri içe aktarma hatası:', error);
            return false;
        }
    }
}