import { BaseUI } from './BaseUI.js';
import { Assignment } from '../models/Assignment.js';

export class AssignmentUI extends BaseUI {
    constructor(manager) {
        super(manager);
    }

    init() {
        this.render();
        this.setupEventListeners();
    }

    setupEventListeners() {
        const form = document.getElementById('assignment-form');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const courseId = document.getElementById('assignment-course').value;
                const title = document.getElementById('assignment-title').value;
                const dueDate = document.getElementById('assignment-date').value;

                if (!courseId) {
                    alert('Lütfen bir ders seçin.');
                    return;
                }

                const newAssignment = new Assignment(Date.now().toString(), courseId, title, dueDate);
                this.manager.addAssignment(newAssignment);
                form.reset();
                this.render();
            });
        }

        const list = document.getElementById('assignment-list');
        if (list) {
            list.addEventListener('click', (e) => {
                if (e.target.classList.contains('toggle-status-btn')) {
                    const id = e.target.getAttribute('data-id');
                    this.manager.toggleAssignmentStatus(id);
                    this.render();
                }
            });
        }
    }

    render() {
        this.renderCourseSelect();
        
        const list = document.getElementById('assignment-list');
        if (!list) return;

        if (this.manager.assignments.length === 0) {
            this.renderEmptyState(list, 'Henüz ödev eklenmemiş.');
            return;
        }

        list.innerHTML = `
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Ders</th>
                        <th>Ödev Başlığı</th>
                        <th>Teslim Tarihi</th>
                        <th>Durum</th>
                        <th>İşlemler</th>
                    </tr>
                </thead>
                <tbody>
                    ${this.manager.assignments.map(assignment => {
                        const course = this.manager.courses.find(c => c.id === assignment.courseId);
                        return `
                            <tr>
                                <td>${course ? course.name : 'Bilinmeyen Ders'}</td>
                                <td>${assignment.title}</td>
                                <td>${assignment.dueDate}</td>
                                <td><span class="status-badge ${assignment.status}">${assignment.status === Assignment.STATUS_COMPLETED ? 'Tamamlandı' : 'Bekliyor'}</span></td>
                                <td>
                                    <button class="toggle-status-btn btn" data-id="${assignment.id}">
                                        ${assignment.status === Assignment.STATUS_COMPLETED ? 'Beklet' : 'Tamamla'}
                                    </button>
                                </td>
                            </tr>
                        `;
                    }).join('')}
                </tbody>
            </table>
        `;
    }

    renderCourseSelect() {
        const select = document.getElementById('assignment-course');
        if (!select) return;

        select.innerHTML = `
            <option value="">Ders Seçiniz...</option>
            ${this.manager.courses.map(course => `
                <option value="${course.id}">${course.name}</option>
            `).join('')}
        `;
    }
}
