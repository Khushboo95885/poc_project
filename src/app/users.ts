import { Injectable, signal } from '@angular/core';
import{HttpClient} from '@angular/common/http';
import { TaskType, UserType } from './models';

@Injectable({
  providedIn: 'root',
})
export class Users {
  constructor(private http: HttpClient) {}
  users = signal<UserType[]>([]);
  tasks = signal<TaskType[]>([]);
  isLoading = signal(false);
  



  loadUsers() {
    this.isLoading.set(true);
    return this.getUsers().subscribe((response: UserType[]) => {
      this.users.set(response);
      complete:this.isLoading.set(false);
      error:
      () => {
    
        this.isLoading.set(false);
      }
    });

  }

  loadTasks() {
    this.isLoading.set(true);
    return this.getTasks().subscribe((response: TaskType[])=>{
      
      console.log(response);
      this.tasks.set(response);
      complete:this.isLoading.set(false);
      error:
      () => {
    
        this.isLoading.set(false);
      }
    
    });
  }

  createTask(taskData: TaskType) {
    return this.http.post('http://localhost:8000/task', taskData);
  }

  deleteTask(taskId: string) {
    return this.http.delete(`http://localhost:8000/tasks/${taskId}`);
  }
  
  getUsers() {
   return this.http.get<UserType[]>('http://localhost:8000/users');
  }

  getTasks()
  {
    return this.http.get<TaskType[]>('http://localhost:8000/tasks');
  }
}
