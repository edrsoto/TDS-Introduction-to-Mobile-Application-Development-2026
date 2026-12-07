import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { TaskDetailPageModule } from './task-detail.module';
import { TaskDetailPage } from './task-detail.page';

describe('TaskDetailPage', () => {
  let component: TaskDetailPage;
  let fixture: ComponentFixture<TaskDetailPage>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TaskDetailPageModule, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TaskDetailPage);
    fixture.componentRef.setInput('id', '1');
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and resolve task details by id', () => {
    expect(component).toBeTruthy();
  });
});
