import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular/lazy';
import { RouterModule } from '@angular/router';

import { TasksPage } from './tasks.page';
import { TasksPageRoutingModule } from './tasks-routing.module';

@NgModule({
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    TasksPageRoutingModule,
  ],
  declarations: [TasksPage],
})
export class TasksPageModule {}
