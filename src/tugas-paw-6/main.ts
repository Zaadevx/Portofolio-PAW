interface Task {
  id: number;
  title: string;
  course: string;
  deadline: string;
  priority: 'Tinggi' | 'Sedang' | 'Rendah';
  completed: boolean;
  createdAt: string;
}

type FilterStatus = 'all' | 'pending' | 'completed';

class StorageRepository<T extends { id: number }> {
  private storageKey: string;

  constructor(storageKey: string) {
    this.storageKey = storageKey;
  }

  getAll(): T[] {
    const raw = localStorage.getItem(this.storageKey);
    if (!raw) return [];
    try {
      return JSON.parse(raw) as T[];
    } catch {
      return [];
    }
  }

  saveAll(items: T[]): void {
    localStorage.setItem(this.storageKey, JSON.stringify(items));
  }
}

const appName = import.meta.env.VITE_APP_NAME || 'Daftar Tugas Kuliah';
const appVersion = import.meta.env.VITE_APP_VERSION || '1.0.0';

const appTitleEl = document.getElementById('app-title') as HTMLHeadingElement;
const appVersionEl = document.getElementById('app-version') as HTMLSpanElement;
const taskForm = document.getElementById('task-form') as HTMLFormElement;
const titleInput = document.getElementById('task-title') as HTMLInputElement;
const courseInput = document.getElementById('task-course') as HTMLInputElement;
const deadlineInput = document.getElementById('task-deadline') as HTMLInputElement;
const priorityInput = document.getElementById('task-priority') as HTMLSelectElement;
const taskListEl = document.getElementById('task-list') as HTMLUListElement;
const taskCounterEl = document.getElementById('task-counter') as HTMLParagraphElement;
const filterButtons = document.querySelectorAll<HTMLButtonElement>('.filter-btn');

appTitleEl.textContent = appName;
appVersionEl.textContent = `v${appVersion}`;

const repo = new StorageRepository<Task>('paw_tasks_zadit_v1');
let tasks: Task[] = repo.getAll();
let currentFilter: FilterStatus = 'all';

if (tasks.length === 0) {
  tasks = [
    {
      id: Date.now(),
      title: 'Pertemuan 6: Git Workflow, TypeScript & Deployment',
      course: 'Pengembangan Aplikasi Web',
      deadline: '2026-12-04',
      priority: 'Tinggi',
      completed: true,
      createdAt: new Date().toLocaleDateString('id-ID'),
    },
  ];
  repo.saveAll(tasks);
}

function renderTasks(): void {
  taskListEl.innerHTML = '';

  const filteredTasks = tasks.filter((task) => {
    if (currentFilter === 'pending') return !task.completed;
    if (currentFilter === 'completed') return task.completed;
    return true;
  });

  const completedCount = tasks.filter((t) => t.completed).length;
  taskCounterEl.textContent = `Total: ${tasks.length} tugas | Selesai: ${completedCount} | Belum: ${tasks.length - completedCount}`;

  if (filteredTasks.length === 0) {
    const emptyLi = document.createElement('li');
    emptyLi.className = 'empty-state';
    emptyLi.textContent = 'Belum ada tugas pada kategori ini.';
    taskListEl.appendChild(emptyLi);
    return;
  }

  filteredTasks.forEach((task) => {
    const li = document.createElement('li');
    li.className = `task-item ${task.completed ? 'completed' : ''}`;

    li.innerHTML = `
      <div class="task-info">
        <div class="task-header">
          <span class="badge priority-${task.priority.toLowerCase()}">${task.priority}</span>
          <span class="course-tag">${task.course}</span>
        </div>
        <h3 class="task-title">${task.title}</h3>
        <small class="task-meta">Deadline: ${task.deadline} &bull; Dibuat: ${task.createdAt}</small>
      </div>
      <div class="task-actions">
        <button type="button" class="btn-toggle" data-id="${task.id}">
          ${task.completed ? 'Batal Selesai' : 'Tandai Selesai'}
        </button>
        <button type="button" class="btn-delete" data-id="${task.id}">Hapus</button>
      </div>
    `;

    taskListEl.appendChild(li);
  });
}

taskForm.addEventListener('submit', (e: SubmitEvent) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const course = courseInput.value.trim();
  const deadline = deadlineInput.value;
  const priority = priorityInput.value as Task['priority'];

  if (!title || !course || !deadline) return;

  const newTask: Task = {
    id: Date.now(),
    title,
    course,
    deadline,
    priority,
    completed: false,
    createdAt: new Date().toLocaleDateString('id-ID'),
  };

  tasks.unshift(newTask);
  repo.saveAll(tasks);
  taskForm.reset();
  renderTasks();
});

taskListEl.addEventListener('click', (e: MouseEvent) => {
  const target = e.target as HTMLElement;
  const idAttr = target.getAttribute('data-id');
  if (!idAttr) return;

  const id = Number(idAttr);

  if (target.classList.contains('btn-toggle')) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
    repo.saveAll(tasks);
    renderTasks();
  } else if (target.classList.contains('btn-delete')) {
    tasks = tasks.filter((t) => t.id !== id);
    repo.saveAll(tasks);
    renderTasks();
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = (btn.getAttribute('data-filter') as FilterStatus) || 'all';
    renderTasks();
  });
});

renderTasks();