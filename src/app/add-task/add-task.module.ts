import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular/lazy';

import { AddTaskPage } from './add-task.page';
import { AddTaskPageRoutingModule } from './add-task-routing.module';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    IonicModule,
    AddTaskPageRoutingModule,
  ],
  declarations: [AddTaskPage],
})
export class AddTaskPageModule {}
