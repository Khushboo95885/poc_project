import { Component, input, output } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { TaskType } from '../models';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  cancel = output<void>();
  taskTitle = '';
  taskSummary = '';
  taskDueDate = '';
  userId = input.required<string>();

  addTask = output<TaskType>();

  onSubmit() {
    this.addTask.emit({
      id: Math.random().toString(),
      userId: this.userId(),
      title: this.taskTitle,
      summary: this.taskSummary,
      dueDate: this.taskDueDate
    });
  }

  onCancel() {
    this.cancel.emit();
  }
}
