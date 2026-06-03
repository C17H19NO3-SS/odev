import StorageService from './StorageService.js';

export default class UIService {
    static chartInstance = null;

    static displayAll(courses = StorageService.getCourses(), assignments = StorageService.getAssignments(), grades = StorageService.getGrades()) {
        this.displayCourses(courses);
        this.displayAssignments(assignments);
        this.displayGrades(grades);
        this.updateCourseSelects();
        this.displayStats(assignments, grades);
    }

    static getCourseName(courseId) {
        const courses = StorageService.getCourses();
        const course = courses.find(c => c.id === courseId);
        return course ? course.name : '<span class="text-red-500">Silinmiş Ders</span>';
    }

    static displayCourses(courses) {
        const list = document.getElementById('course-list');
        list.innerHTML = '';

        if (courses.length === 0) {
            list.innerHTML = `<tr><td colspan="2" class="py-4 text-center text-slate-400">Aranan ders bulunamadı.</td></tr>`;
            return;
        }

        courses.forEach(course => {
            const row = document.createElement('tr');
            row.className = 'border-b border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition';
            row.innerHTML = `
                <td class="py-3 px-5 font-medium text-slate-800 dark:text-slate-200">${course.name}</td>
                <td class="py-3 px-5 text-center">
                    <button class="delete-course-btn text-red-500 hover:text-red-700 transition transform hover:scale-110" data-id="${course.id}" title="Dersi Sil">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            `;
            list.appendChild(row);
        });
    }

    static displayAssignments(assignments) {
        const list = document.getElementById('assignment-list');
        list.innerHTML = '';

        if (assignments.length === 0) {
            list.innerHTML = `<tr><td colspan="5" class="py-4 text-center text-slate-400">Aranan kriterlere uygun ödev bulunamadı.</td></tr>`;
            return;
        }

        const now = new Date();
        now.setHours(0,0,0,0);
        const tomorrow = new Date(now);
        tomorrow.setDate(now.getDate() + 1);

        assignments.forEach(assign => {
            const courseName = this.getCourseName(assign.courseId);
            const isCompleted = assign.status === 'Tamamlandı';
            
            let statusColor = isCompleted ? 'bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800' : 'bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400 dark:border-yellow-800';
            const statusIcon = isCompleted ? 'fa-check' : 'fa-hourglass-half';

            // Deadline Highlight Logic
            let dateClass = '';
            if (!isCompleted) {
                const dueDate = new Date(assign.dueDate);
                dueDate.setHours(0,0,0,0);
                if (dueDate < now) {
                    dateClass = 'text-red-600 dark:text-red-400 font-bold';
                } else if (dueDate.getTime() === now.getTime() || dueDate.getTime() === tomorrow.getTime()) {
                    dateClass = 'text-orange-500 dark:text-orange-400 font-bold';
                }
            }

            const row = document.createElement('tr');
            row.className = 'border-b border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition';
            row.innerHTML = `
                <td class="py-3 px-5 font-medium text-slate-800 dark:text-slate-200">${courseName}</td>
                <td class="py-3 px-5">${assign.title}</td>
                <td class="py-3 px-5 text-center ${dateClass}">${new Date(assign.dueDate).toLocaleDateString('tr-TR')}</td>
                <td class="py-3 px-5 text-center">
                    <span class="px-3 py-1 border rounded-full text-xs font-semibold cursor-pointer toggle-status-btn flex items-center justify-center gap-1 w-28 mx-auto hover:shadow-md transition ${statusColor}" data-id="${assign.id}" data-status="${assign.status}">
                        <i class="fas ${statusIcon}"></i> ${assign.status}
                    </span>
                </td>
                <td class="py-3 px-5 text-center">
                    <button class="delete-assign-btn text-red-500 hover:text-red-700 transition transform hover:scale-110" data-id="${assign.id}" title="Ödevi Sil">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            `;
            list.appendChild(row);
        });
    }

    static displayGrades(grades) {
        const list = document.getElementById('grade-list');
        list.innerHTML = '';

        if (grades.length === 0) {
            list.innerHTML = `<tr><td colspan="6" class="py-4 text-center text-slate-400">Not bulunamadı.</td></tr>`;
            return;
        }

        grades.forEach(grade => {
            const courseName = this.getCourseName(grade.courseId);
            
            let avgColor = 'text-green-600 bg-green-50 dark:bg-green-900/20 dark:text-green-400';
            if(grade.average < 50) avgColor = 'text-red-600 bg-red-50 dark:bg-red-900/20 dark:text-red-400';
            else if(grade.average < 70) avgColor = 'text-yellow-600 bg-yellow-50 dark:bg-yellow-900/20 dark:text-yellow-400';

            let letterColor = 'text-slate-600 dark:text-slate-300';
            if(['FF', 'FD'].includes(grade.letterGrade)) letterColor = 'text-red-600 dark:text-red-400 font-bold';
            else if(['AA', 'BA'].includes(grade.letterGrade)) letterColor = 'text-green-600 dark:text-green-400 font-bold';

            const row = document.createElement('tr');
            row.className = 'border-b border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition';
            row.innerHTML = `
                <td class="py-3 px-5 font-medium text-slate-800 dark:text-slate-200">${courseName}</td>
                <td class="py-3 px-5 text-center font-medium">${grade.midterm}</td>
                <td class="py-3 px-5 text-center font-medium">${grade.final}</td>
                <td class="py-3 px-5 text-center font-bold">
                    <span class="px-2 py-1 rounded-md ${avgColor}">${grade.average.toFixed(2)}</span>
                </td>
                <td class="py-3 px-5 text-center ${letterColor}">${grade.letterGrade}</td>
                <td class="py-3 px-5 text-center">
                    <button class="delete-grade-btn text-red-500 hover:text-red-700 transition transform hover:scale-110" data-id="${grade.id}" title="Notu Sil">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                </td>
            `;
            list.appendChild(row);
        });
    }

    static displayStats(assignments, grades) {
        // Progress Bar Calculation
        const totalAssign = assignments.length;
        const completedAssign = assignments.filter(a => a.status === 'Tamamlandı').length;
        const percent = totalAssign === 0 ? 0 : Math.round((completedAssign / totalAssign) * 100);
        
        document.getElementById('progress-text').innerText = `${completedAssign} / ${totalAssign} Tamamlandı`;
        document.getElementById('progress-percent').innerText = `${percent}%`;
        document.getElementById('progress-bar').style.width = `${percent}%`;

        // Chart.js Rendering
        const canvas = document.getElementById('gradesChart');
        if (!canvas) return;

        if (this.chartInstance) {
            this.chartInstance.destroy();
        }

        const labels = [];
        const data = [];
        const backgroundColors = [];

        grades.forEach(g => {
            labels.push(this.getCourseName(g.courseId));
            data.push(g.average);
            backgroundColors.push(g.average >= 50 ? 'rgba(79, 70, 229, 0.7)' : 'rgba(239, 68, 68, 0.7)');
        });

        const isDarkMode = document.documentElement.classList.contains('dark');
        const textColor = isDarkMode ? '#94a3b8' : '#64748b';
        const gridColor = isDarkMode ? '#334155' : '#e2e8f0';

        this.chartInstance = new Chart(canvas, {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Ders Ortalaması',
                    data: data,
                    backgroundColor: backgroundColors,
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                return ` Ortalama: ${context.parsed.y}`;
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        max: 100,
                        ticks: { color: textColor },
                        grid: { color: gridColor }
                    },
                    x: {
                        ticks: { color: textColor },
                        grid: { display: false }
                    }
                }
            }
        });
    }

    static updateCourseSelects() {
        const courses = StorageService.getCourses();
        const selects = [document.getElementById('assign-course-select'), document.getElementById('grade-course-select')];
        
        selects.forEach(select => {
            if(!select) return;
            select.innerHTML = '<option value="">Ders Seçin...</option>';
            courses.forEach(course => {
                const option = document.createElement('option');
                option.value = course.id;
                option.textContent = course.name;
                select.appendChild(option);
            });
        });
    }

    static clearFields(formId) {
        document.getElementById(formId).reset();
    }

    static showAlert(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        
        const bgColor = type === 'success' ? 'bg-green-600' : (type === 'error' ? 'bg-red-600' : 'bg-indigo-600');
        const icon = type === 'success' ? 'fa-check-circle' : (type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle');
        
        toast.className = `${bgColor} text-white px-5 py-3 rounded-md shadow-xl flex items-center gap-3 transform transition-all duration-300 translate-y-10 opacity-0 text-sm font-semibold tracking-wide`;
        toast.innerHTML = `
            <i class="fas ${icon} text-lg"></i>
            <span>${message}</span>
        `;
        
        container.appendChild(toast);
        toast.offsetHeight; // Reflow
        toast.classList.remove('translate-y-10', 'opacity-0');

        setTimeout(() => {
            toast.classList.add('translate-y-2', 'opacity-0');
            setTimeout(() => toast.remove(), 300);
        }, 3000);
    }
}