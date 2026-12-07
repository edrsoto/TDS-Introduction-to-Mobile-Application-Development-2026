import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController, ToastController } from '@ionic/angular/lazy';
import { TASK_TYPE_MAP, TASK_TYPE_OPTIONS, Task, TaskType } from '../models/task.model';
import { TaskService } from '../services/task.service';

export type StatusFilter = 'pending' | 'completed';
export type TypeFilter = 'all' | TaskType;

@Component({
  selector: 'app-tasks',
  templateUrl: './tasks.page.html',
  styleUrls: ['./tasks.page.scss'],
  standalone: false,
})
export class TasksPage {
  protected readonly taskService = inject(TaskService);
  private readonly alertCtrl = inject(AlertController);
  private readonly toastCtrl = inject(ToastController);
  private readonly route = inject(ActivatedRoute);

  protected readonly typeOptions = TASK_TYPE_OPTIONS;
  protected readonly typeMap = TASK_TYPE_MAP;

  readonly statusFilter = signal<StatusFilter>('pending');
  readonly typeFilter = signal<TypeFilter>('all');

  readonly filteredTasks = computed(() => {
    const showCompleted = this.statusFilter() === 'completed';
    const selectedType = this.typeFilter();

    return this.taskService.tasks().filter((task) => {
      if (task.completed !== showCompleted) {
        return false;
      }
      if (selectedType !== 'all' && task.type !== selectedType) {
        return false;
      }
      return true;
    });
  });

  constructor() {
    this.route.queryParamMap.subscribe((params) => {
      const filter = params.get('filter');
      if (filter === 'completed' || filter === 'pending') {
        this.statusFilter.set(filter);
      }
    });
  }

  onStatusChange(event: CustomEvent): void {
    const value = event.detail.value;
    if (value === 'pending' || value === 'completed') {
      this.statusFilter.set(value);
    }
  }

  setTypeFilter(type: TypeFilter): void {
    this.typeFilter.set(type);
  }

  async onToggleCompletion(task: Task, event: Event): Promise<void> {
    event.stopPropagation();
    this.taskService.toggleTaskCompletion(task.id);
    const message = task.completed
      ? 'Tarea marcada como pendiente'
      : 'Tarea marcada como completada';
    const toast = await this.toastCtrl.create({
      message,
      duration: 1800,
      position: 'bottom',
    });
    await toast.present();
  }

  async confirmDelete(task: Task, event: Event): Promise<void> {
    event.stopPropagation();
    const alert = await this.alertCtrl.create({
      header: 'Eliminar tarea',
      message: `¿Estás seguro de que deseas eliminar "${task.title}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.taskService.deleteTask(task.id);
            void this.presentToast('Tarea eliminada');
          },
        },
      ],
    });
    await alert.present();
  }

  private async presentToast(message: string): Promise<void> {
    const toast = await this.toastCtrl.create({
      message,
      duration: 1800,
      position: 'bottom',
    });
    await toast.present();
  }
}
