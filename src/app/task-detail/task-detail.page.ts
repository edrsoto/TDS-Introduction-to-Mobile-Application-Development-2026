import { Component, computed, inject, input } from '@angular/core';
import { Router } from '@angular/router';
import { AlertController, Platform, ToastController } from '@ionic/angular/lazy';
import { TASK_TYPE_MAP } from '../models/task.model';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-detail',
  templateUrl: './task-detail.page.html',
  styleUrls: ['./task-detail.page.scss'],
  standalone: false,
})
export class TaskDetailPage {
  private readonly taskService = inject(TaskService);
  private readonly platform = inject(Platform);
  private readonly router = inject(Router);
  private readonly alertCtrl = inject(AlertController);
  private readonly toastCtrl = inject(ToastController);

  readonly id = input.required<string>();
  protected readonly task = computed(() => this.taskService.getTaskById(this.id()));
  protected readonly typeMap = TASK_TYPE_MAP;
  protected readonly backButtonText = this.platform.is('ios') ? 'Tareas' : '';

  async toggleCompletion(): Promise<void> {
    const current = this.task();
    if (!current) {
      return;
    }
    this.taskService.toggleTaskCompletion(current.id);
    const toast = await this.toastCtrl.create({
      message: current.completed
        ? 'Tarea marcada como pendiente'
        : 'Tarea marcada como completada',
      duration: 1800,
      position: 'bottom',
    });
    await toast.present();
  }

  async confirmDelete(): Promise<void> {
    const current = this.task();
    if (!current) {
      return;
    }

    const alert = await this.alertCtrl.create({
      header: 'Eliminar tarea',
      message: `¿Estás seguro de que deseas eliminar "${current.title}"?`,
      buttons: [
        {
          text: 'Cancelar',
          role: 'cancel',
        },
        {
          text: 'Eliminar',
          role: 'destructive',
          handler: () => {
            this.taskService.deleteTask(current.id);
            void this.presentToast('Tarea eliminada');
            void this.router.navigateByUrl('/tabs/tasks', { replaceUrl: true });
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
