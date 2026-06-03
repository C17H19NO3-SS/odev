import Course from './models/Course.js';
import Assignment from './models/Assignment.js';
import Grade from './models/Grade.js';
import StorageService from './services/StorageService.js';
import UIService from './services/UIService.js';

// Sorting state
let sortState = {
    course: { col: null, dir: 1 },
    assignment: { col: null, dir: 1 },
    grade: { col: null, dir: 1 }
};

document.addEventListener('DOMContentLoaded', () => {
    // Init Dark Mode based on system preference or local storage
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('dark');
    } else {
        document.documentElement.classList.remove('dark');
    }

    triggerListsUpdate();

    const dateInput = document.getElementById('assign-date');
    if(dateInput) {
        const today = new Date().toISOString().split('T')[0];
        dateInput.setAttribute('min', today);
    }
});

// Theme Toggle
document.getElementById('dark-mode-toggle').addEventListener('click', () => {
    document.documentElement.classList.toggle('dark');
    if (document.documentElement.classList.contains('dark')) {
        localStorage.theme = 'dark';
    } else {
        localStorage.theme = 'light';
    }
    // Re-render chart for color sync
    triggerListsUpdate();
});

// Export Data
document.getElementById('export-btn').addEventListener('click', () => {
    const dataStr = StorageService.exportData();
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `akademik_sistem_yedek_${new Date().toLocaleDateString('tr-TR')}.json`;
    a.click();
    URL.revokeObjectURL(url);
    UIService.showAlert('Veriler dışa aktarıldı.', 'success');
});

// Import Data
document.getElementById('import-btn').addEventListener('click', () => {
    document.getElementById('import-file').click();
});

document.getElementById('import-file').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
        const success = StorageService.importData(event.target.result);
        if (success) {
            triggerListsUpdate();
            UIService.showAlert('Veriler başarıyla içe aktarıldı.', 'success');
        } else {
            UIService.showAlert('Geçersiz veya bozuk dosya!', 'error');
        }
    };
    reader.readAsText(file);
    e.target.value = ''; // Reset input
});

// Form Submissions
document.getElementById('course-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('course-name').value;
    if(name.trim() === '') return UIService.showAlert('Lütfen ders adını girin.', 'error');

    StorageService.addCourse(new Course(name));
    triggerListsUpdate();
    UIService.clearFields('course-form');
    UIService.showAlert('Ders eklendi.', 'success');
});

document.getElementById('assignment-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const courseId = document.getElementById('assign-course-select').value;
    const title = document.getElementById('assign-title').value;
    const dueDate = document.getElementById('assign-date').value;

    if(!courseId || title.trim() === '' || !dueDate) return UIService.showAlert('Tüm alanları doldurun.', 'error');

    StorageService.addAssignment(new Assignment(courseId, title, dueDate));
    triggerListsUpdate();
    UIService.clearFields('assignment-form');
    UIService.showAlert('Ödev eklendi.', 'success');
});

document.getElementById('grade-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const courseId = document.getElementById('grade-course-select').value;
    const midterm = document.getElementById('grade-midterm').value;
    const final = document.getElementById('grade-final').value;

    if(!courseId || midterm === '' || final === '') return UIService.showAlert('Tüm notları girin.', 'error');
    if(midterm < 0 || midterm > 100 || final < 0 || final > 100) return UIService.showAlert('Notlar 0-100 arası olmalıdır.', 'error');

    StorageService.addGrade(new Grade(courseId, midterm, final));
    triggerListsUpdate();
    UIService.clearFields('grade-form');
    UIService.showAlert('Not kaydedildi.', 'success');
});

// Global Event Delegation (Delete, Toggle, Sort)
document.querySelector('main').addEventListener('click', (e) => {
    const getTargetBtn = (className) => e.target.closest(className);

    // Sorting functionality
    const sortHeader = getTargetBtn('.sortable-header');
    if (sortHeader) {
        const targetTable = sortHeader.dataset.target;
        const sortCol = sortHeader.dataset.sort;
        
        if (sortState[targetTable].col === sortCol) {
            sortState[targetTable].dir *= -1; // Toggle direction
        } else {
            sortState[targetTable].col = sortCol;
            sortState[targetTable].dir = 1;
        }
        
        // Update Icons
        document.querySelectorAll(`.sortable-header[data-target="${targetTable}"] i`).forEach(i => i.className = 'fas fa-sort ml-1 text-slate-400');
        const icon = sortHeader.querySelector('i');
        icon.className = sortState[targetTable].dir === 1 ? 'fas fa-sort-up ml-1 text-indigo-500 dark:text-indigo-400' : 'fas fa-sort-down ml-1 text-indigo-500 dark:text-indigo-400';

        triggerListsUpdate();
        return;
    }

    if(getTargetBtn('.delete-course-btn')) {
        const id = getTargetBtn('.delete-course-btn').dataset.id;
        if(confirm('Dersi silerseniz bağlı ödev ve notlar da silinir. Emin misiniz?')) {
            StorageService.deleteCourse(id);
            triggerListsUpdate();
            UIService.showAlert('Ders ve ilişkili kayıtlar silindi.', 'success');
        }
    }

    if(getTargetBtn('.delete-assign-btn')) {
        const id = getTargetBtn('.delete-assign-btn').dataset.id;
        if(confirm('Ödevi silmek istediğinize emin misiniz?')) {
            StorageService.deleteAssignment(id);
            triggerListsUpdate();
            UIService.showAlert('Ödev silindi.', 'success');
        }
    }

    if(getTargetBtn('.delete-grade-btn')) {
        const id = getTargetBtn('.delete-grade-btn').dataset.id;
        if(confirm('Notu silmek istediğinize emin misiniz?')) {
            StorageService.deleteGrade(id);
            triggerListsUpdate();
            UIService.showAlert('Not silindi.', 'success');
        }
    }

    if(getTargetBtn('.toggle-status-btn')) {
        const btn = getTargetBtn('.toggle-status-btn');
        const newStatus = btn.dataset.status === 'Bekliyor' ? 'Tamamlandı' : 'Bekliyor';
        StorageService.updateAssignmentStatus(btn.dataset.id, newStatus);
        triggerListsUpdate();
        UIService.showAlert('Durum güncellendi.', 'success');
    }
});

// Search & Filter
document.getElementById('search-input').addEventListener('input', triggerListsUpdate);
document.getElementById('filter-status').addEventListener('change', triggerListsUpdate);

// Main rendering orchestrator
function triggerListsUpdate() {
    const searchText = document.getElementById('search-input').value.toLowerCase();
    const status = document.getElementById('filter-status').value;
    
    let courses = StorageService.getCourses();
    let assignments = StorageService.getAssignments();
    let grades = StorageService.getGrades();

    // 1. Filtering
    courses = courses.filter(c => c.name.toLowerCase().includes(searchText));
    assignments = assignments.filter(a => {
        const cName = UIService.getCourseName(a.courseId).toLowerCase();
        return (a.title.toLowerCase().includes(searchText) || cName.includes(searchText)) && 
               (status === 'all' || a.status === status);
    });
    grades = grades.filter(g => UIService.getCourseName(g.courseId).toLowerCase().includes(searchText));

    // 2. Sorting helpers
    const sortArray = (arr, col, dir) => {
        if(!col) return arr;
        return arr.sort((a, b) => {
            let valA = a[col];
            let valB = b[col];
            if(col === 'title' || col === 'name' || col === 'letterGrade' || col === 'status') {
                return valA.localeCompare(valB) * dir;
            } else if(col === 'dueDate') {
                return (new Date(valA) - new Date(valB)) * dir;
            }
            return (valA - valB) * dir; // Numeric fields
        });
    };

    // 3. Apply sorting
    courses = sortArray(courses, sortState.course.col, sortState.course.dir);
    assignments = sortArray(assignments, sortState.assignment.col, sortState.assignment.dir);
    grades = sortArray(grades, sortState.grade.col, sortState.grade.dir);

    // 4. Render UI
    UIService.displayAll(courses, assignments, grades);
}