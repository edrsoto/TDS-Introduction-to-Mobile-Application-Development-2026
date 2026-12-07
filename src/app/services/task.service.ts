import { Injectable, computed, signal } from '@angular/core';
import { Task, TaskType } from '../models/task.model';

const STORAGE_KEY = 'todo_list_tasks_v1';

const DEFAULT_TASKS: Task[] = [
  {
    id: '1',
    title: 'Preparar presentación trimestral',
    description: 'Actualizar las métricas del proyecto y revisar las diapositivas antes de la reunión con el equipo.',
    type: 'trabajo',
    completed: false,
    createdAt: Date.now() - 3600 * 1000 * 5,
  },
  {
    id: '2',
    title: 'Comprar despensa semanal',
    description: 'Frutas, verduras, leche, café y artículos de limpieza para la casa.',
    type: 'casa',
    completed: false,
    createdAt: Date.now() - 3600 * 1000 * 3,
  },
  {
    id: '3',
    title: 'Enviar propuesta comercial',
    description: 'Revisar el presupuesto y enviar la cotización final al cliente nuevo.',
    type: 'negocios',
    completed: true,
    createdAt: Date.now() - 3600 * 1000 * 24,
  },
];

@Injectable({
  providedIn: 'root',
})
export class TaskService {
  private readonly tasksSignal = signal<Task[]>(this.loadFromStorage());

  readonly tasks = this.tasksSignal.asReadonly();
  readonly pendingTasks = computed(() => this.tasksSignal().filter((task) => !task.completed));
  readonly completedTasks = computed(() => this.tasksSignal().filter((task) => task.completed));
  readonly pendingCount = computed(() => this.pendingTasks().length);
  readonly completedCount = computed(() => this.completedTasks().length);
  readonly totalCount = computed(() => this.tasksSignal().length);
  readonly completionPercentage = computed(() => {
    const total = this.totalCount();
    return total === 0 ? 0 : Math.round((this.completedCount() / total) * 100);
  });

  getTaskById(id: string): Task | undefined {
    return this.tasksSignal().find((task) => task.id === id);
  }

  addTask(title: string, description: string, type: TaskType): Task {
    const newTask: Task = {
      id: this.generateId(),
      title: title.trim(),
      description: description.trim(),
      type,
      completed: false,
      createdAt: Date.now(),
    };

    this.tasksSignal.update((current) => [newTask, ...current]);
    this.saveToStorage();
    return newTask;
  }

  toggleTaskCompletion(id: string): void {
    this.tasksSignal.update((current) =>
      current.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    );
    this.saveToStorage();
  }

  deleteTask(id: string): void {
    this.tasksSignal.update((current) => current.filter((task) => task.id !== id));
    this.saveToStorage();
  }

  countByType(type: TaskType, completed: boolean): number {
    return this.tasksSignal().filter(
      (task) => task.type === type && task.completed === completed
    ).length;
  }

  private generateId(): string {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  private loadFromStorage(): Task[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return DEFAULT_TASKS;
      }
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : DEFAULT_TASKS;
    } catch {
      return DEFAULT_TASKS;
    }
  }

  private saveToStorage(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.tasksSignal()));
    } catch {
      // Ignore storage quota or private mode errors
    }
  }
}
