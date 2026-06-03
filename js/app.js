import { AcademicManager } from './core/AcademicManager.js';
import { DashboardUI } from './ui/DashboardUI.js';
import { CourseUI } from './ui/CourseUI.js';
import { AssignmentUI } from './ui/AssignmentUI.js';
import { GradeUI } from './ui/GradeUI.js';

document.addEventListener('DOMContentLoaded', () => {
    const manager = new AcademicManager();
    const path = window.location.pathname;
    const page = path.split('/').pop();

    let ui;

    if (page === 'courses.html') {
        ui = new CourseUI(manager);
    } else if (page === 'assignments.html') {
        ui = new AssignmentUI(manager);
    } else if (page === 'grades.html') {
        ui = new GradeUI(manager);
    } else {
        // Default to Dashboard
        ui = new DashboardUI(manager);
    }

    ui.init();
});
