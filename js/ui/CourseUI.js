import { BaseUI } from './BaseUI.js';
import { Course } from '../models/Course.js';

export class CourseUI extends BaseUI {
    constructor(manager) {
        super(manager);
    }

    init() {
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const form = document.getElementById('course-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('course-name').value;
                const instructor = document.getElementById('course-instructor').value;
                const credit = Number(document.getElementById('course-credit').value);

                const newCourse = new Course(Date.now().toString(), name, instructor, credit);
                this.manager.addCourse(newCourse);
                form.reset();
                this.render();
            });
        }

        // Event delegation for delete buttons
        const list = document.getElementById('course-list');
        if (list) {
            list.addEventListener('click', (e) => {
                if (e.target.classList.contains('delete-btn')) {
                    const id = e.target.getAttribute('data-id');
                    if (confirm('Bu dersi ve ilgili tüm ödev/notları silmek istediğinize emin misiniz?')) {
                        this.manager.deleteCourse(id);
                        this.render();
                    }
                }
            });
        }
    }

    render() {
        const list = document.getElementById('course-list');
        if (!list) return;

        if (this.manager.courses.length === 0) {
            this.renderEmptyState(list, 'Henüz ders eklenmemiş.');
            return;
        }

        list.innerHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Ders Adı</th>
                        <th>Eğitmen</th>
                        <th>Kredi</th>
                        <th>İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.manager.courses.map(course => `
                        <tr>
                            <td>${course.name}</td>
                            <td>${course.instructor}</td>
                            <td>${course.credit}</td>
                            <td>
                                <button class="delete-btn btn-danger" data-id="${course.id}">Sil</button>
                            </td>
                        </tr>
                    `).join('')}
                </tbody>
            </table>
        `;
    }
}
