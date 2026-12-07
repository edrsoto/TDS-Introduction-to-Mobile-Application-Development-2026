import { TestBed } from '@angular/core/testing';
import { TaskService } from './task.service';

describe('TaskService', () => {
  let service: TaskService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TaskService);
  });

  it('should be created with default tasks', () => {
    expect(service).toBeTruthy();
    expect(service.totalCount()).toBeGreaterThan(0);
    expect(service.pendingCount()).toBeGreaterThan(0);
  });

  it('should add a new task with title, description, and type', () => {
    const initialTotal = service.totalCount();
    const created = service.addTask('Nueva tarea', 'Descripción de prueba', 'negocios');

    expect(created.title).toBe('Nueva tarea');
    expect(created.description).toBe('Descripción de prueba');
    expect(created.type).toBe('negocios');
    expect(created.completed).toBe(false);
    expect(service.totalCount()).toBe(initialTotal + 1);
    expect(service.getTaskById(created.id)).toEqual(created);
  });

  it('should toggle task completion', () => {
    const created = service.addTask('Completar', 'Detalle', 'casa');
    expect(created.completed).toBe(false);

    service.toggleTaskCompletion(created.id);
    expect(service.getTaskById(created.id)?.completed).toBe(true);

    service.toggleTaskCompletion(created.id);
    expect(service.getTaskById(created.id)?.completed).toBe(false);
  });

  it('should delete a task by id', () => {
    const created = service.addTask('Eliminar', 'Detalle', 'trabajo');
    const countBefore = service.totalCount();

    service.deleteTask(created.id);
    expect(service.totalCount()).toBe(countBefore - 1);
    expect(service.getTaskById(created.id)).toBeUndefined();
  });
});
