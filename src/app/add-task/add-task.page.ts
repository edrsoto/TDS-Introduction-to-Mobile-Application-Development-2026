import { Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ToastController } from '@ionic/angular/lazy';
import { TASK_TYPE_OPTIONS, TaskType } from '../models/task.model';
import { TaskService } from '../services/task.service';

function nonBlankValidator(control: AbstractControl): ValidationErrors | null {
  const value = typeof control.value === 'string' ? control.value.trim() : '';
  return value.length > 0 ? null : { required: true };
}

@Component({
  selector: 'app-add-task',
  templateUrl: './add-task.page.html',
  styleUrls: ['./add-task.page.scss'],
  standalone: false,
})
export class AddTaskPage {
  private readonly fb = inject(FormBuilder);
  private readonly taskService = inject(TaskService);
  private readonly router = inject(Router);
  private readonly toastCtrl = inject(ToastController);

  protected readonly typeOptions = TASK_TYPE_OPTIONS;

  readonly taskForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, nonBlankValidator]],
    description: ['', [Validators.required, nonBlankValidator]],
    type: ['trabajo' as TaskType, [Validators.required]],
  });

  selectType(type: TaskType): void {
    this.taskForm.controls.type.setValue(type);
  }

  async onSubmit(): Promise<void> {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    const { title, description, type } = this.taskForm.getRawValue();
    this.taskService.addTask(title, description, type);

    const toast = await this.toastCtrl.create({
      message: 'Tarea agregada correctamente',
      duration: 2000,
      color: 'success',
      position: 'bottom',
    });
    await toast.present();

    this.taskForm.reset({
      title: '',
      description: '',
      type: 'trabajo',
    });

    await this.router.navigateByUrl('/tabs/tasks');
  }

  onCancel(): void {
    this.taskForm.reset({
      title: '',
      description: '',
      type: 'trabajo',
    });
    this.router.navigateByUrl('/tabs/tasks');
  }
}
