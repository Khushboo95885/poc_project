import { Component, inject, input } from '@angular/core';
import {Task} from '../task/task';
import {NewTask} from '../new-task/new-task';
import {TaskType} from '../models';
import { Users } from '../users';
@Component({
  selector: 'app-tasks',
  imports: [Task, NewTask],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {

  name= input.required<string>();
  userId= input.required<string>();
  isAddingTask = false;
  private usersService = inject(Users);
  // tasks = [
  //   {
  //     id: 't1',
  //     userId: 'u1',
  //     title: 'Master Angular',
  //     summary:
  //       'Learn all the basic and advanced features of Angular & how to apply them.',
  //     dueDate: '2025-12-31',
  //   },
  //   {
  //     id: 't2',
  //     userId: 'u3',
  //     title: 'Build first prototype',
  //     summary: 'Build a first prototype of the online shop website',
  //     dueDate: '2024-05-31',
  //   },
  //   {
  //     id: 't3',
  //     userId: 'u3',
  //     title: 'Prepare issue template',
  //     summary:
  //       'Prepare and describe an issue template which will help with project management',
  //     dueDate: '2024-06-15',
  //   },
  // ];

  tasks = this.usersService.tasks;
    get selectedUserTasks() {
    return this.tasks().filter((task) => task.userId === this.userId());
  }

  onDeleteTask(taskId: string) {
    this.usersService.deleteTask(taskId)
    .subscribe(() => {

      this.usersService.loadTasks();
      

    });

  }

  onAddTask() {
    this.isAddingTask = true;
  }
  onCreateTask(taskData: TaskType) {
    const newTask = {
      id: taskData.id,
      userId: taskData.userId,
      title: taskData.title,
      summary: taskData.summary,
      dueDate: taskData.dueDate,
    };
    // this.tasks.update((currentTasks) => [newTask, ...currentTasks]);
    this.usersService.createTask(newTask).subscribe(() => {
      this.usersService.loadTasks();
    
    });
    this.isAddingTask = false;
  }

}
