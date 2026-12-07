import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';

import { AddTaskPageModule } from './add-task.module';
import { AddTaskPage } from './add-task.page';

describe('AddTaskPage', () => {
  let component: AddTaskPage;
  let fixture: ComponentFixture<AddTaskPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddTaskPageModule, RouterModule.forRoot([])],
    }).compileComponents();

    fixture = TestBed.createComponent(AddTaskPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create with invalid empty form and default type trabajo', () => {
    expect(component).toBeTruthy();
    expect(component.taskForm.invalid).toBe(true);
    expect(component.taskForm.controls.type.value).toBe('trabajo');
  });

  it('should become valid when title, description, and type are provided', () => {
    component.taskForm.setValue({
      title: 'Llamar cliente',
      description: 'Confirmar reunión de mañana',
      type: 'negocios',
    });
    expect(component.taskForm.valid).toBe(true);
  });
});
