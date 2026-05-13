import { Component, input , output} from '@angular/core';
import {TaskType} from '../models';

// interface TaskType {
//   id: string;
//   userId: string;
//   title: string;
//   summary: string;
//   dueDate: string;
// }

@Component({
  selector: 'app-task',
  imports: [],
  templateUrl: './task.html',
  styleUrl: './task.css',
})
export class Task {
  task = input.required<TaskType>();
  deleteTask = output<string>();

  onDeleteTask() {
    this.deleteTask.emit(this.task().id);
  }

}
