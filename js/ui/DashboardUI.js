import { BaseUI } from './BaseUI.js';
import { Assignment } from '../models/Assignment.js';

export class DashboardUI extends BaseUI {
    constructor(manager) {
        super(manager);
    }

    init() {
        this.render();
    }

    render() {
        const dashboardContent = document.getElementById('dashboard-content');
        if (!dashboardContent) return;

        const totalCourses = this.manager.courses.length;
        const pendingAssignments = this.manager.getAssignmentsByStatus(Assignment.STATUS_PENDING).length;
        const gpa = this.manager.calculateGPA();

        dashboardContent.innerHTML = `
            <div class="stats-grid">
                <div class="stat-card">
                    <h3>Toplam Ders</h3>
                    <p class="stat-value">${totalCourses}</p>
                </div>
                <div class="stat-card">
                    <h3>Bekleyen Ödevler</h3>
                    <p class="stat-value">${pendingAssignments}</p>
                </div>
                <div class="stat-card">
                    <h3>Genel Not Ortalaması (GPA)</h3>
                    <p class="stat-value">${gpa}</p>
                </div>
            </div>
            
            <div class="quick-actions">
                <h2>Hızlı İşlemler</h2>
                <div class="button-group">
                    <a href="courses.html" class="btn">Ders Ekle</a>
                    <a href="assignments.html" class="btn">Ödev Ekle</a>
                </div>
            </div>
        `;
    }
}
