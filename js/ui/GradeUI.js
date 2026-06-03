import { BaseUI } from './BaseUI.js';

export class GradeUI extends BaseUI {
    constructor(manager) {
        super(manager);
    }

    init() {
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const form = document.getElementById('grade-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const courseId = document.getElementById('grade-course').value;
                const midterm = document.getElementById('grade-midterm').value;
                const final = document.getElementById('grade-final').value;

                if (!courseId) {
                    alert('Lütfen bir ders seçin.');
                    return;
                }

                this.manager.updateGrade(courseId, midterm, final);
                form.reset();
                this.render();
            });
        }
    }

    render() {
        this.renderCourseSelect();
        
        const list = document.getElementById('grade-list');
        if (!list) return;

        if (this.manager.grades.length === 0) {
            this.renderEmptyState(list, 'Henüz not girişi yapılmamış (Ders eklediğinizde burada görünecektir).');
            return;
        }

        list.innerHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Ders</th>
                        <th>Vize</th>
                        <th>Final</th>
                        <th>Ortalama</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.manager.grades.map(grade => {
                        const course = this.manager.courses.find(c => c.id === grade.courseId);
                        return `
                            <tr>
                                <td>${course ? course.name : 'Bilinmeyen Ders'}</td>
                                <td>${grade.midterm}</td>
                                <td>${grade.final}</td>
                                <td><strong>${grade.average.toFixed(2)}</strong></td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    }

    renderCourseSelect() {
        const select = document.getElementById('grade-course');
        if (!select) return;

        select.innerHTML = `
            <option value="">Ders Seçiniz...</option>
            ${this.manager.courses.map(course => `
                <option value="${course.id}">${course.name}</option>
            `).join('')}
        `;
    }
}
