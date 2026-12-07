import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { TasksPageModule } from './tasks.module';
import { TasksPage } from './tasks.page';

describe('TasksPage', () => {
  let component: TasksPage;
  let fixture: ComponentFixture<TasksPage>;

  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TasksPageModule, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(TasksPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and show pending tasks by default', () => {
    expect(component).toBeTruthy();
    expect(component.statusFilter()).toBe('pending');
    expect(component.filteredTasks().every((t) => !t.completed)).toBe(true);
  });
});
