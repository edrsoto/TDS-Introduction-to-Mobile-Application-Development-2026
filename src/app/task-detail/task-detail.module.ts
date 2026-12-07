import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { RouterModule } from '@angular/router';

import { TaskDetailPage } from './task-detail.page';
import { TaskDetailPageRoutingModule } from './task-detail-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    TaskDetailPageRoutingModule,
  ],
  declarations: [TaskDetailPage],
})
export class TaskDetailPageModule {}
