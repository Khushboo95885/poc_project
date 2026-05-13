import { Component, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { User } from './user/user';
import { DUMMY_USERS } from '../dummy_users';
import { Tasks } from './tasks/tasks';
import {Users} from './users';
import { inject } from '@angular/core';
import {UserType} from './models';
import { Loader } from './shared/loader/loader';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Header, User, Tasks, Loader],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
// export class App {
//   protected readonly title = signal('poc_project');
//   protected readonly users = DUMMY_USERS;
//   protected readonly selectedUserId = signal<string>(this.users[0].name);
  
//   onUserSelect(userId: string) {
//     let selectedUser = this.users.find(user => user.id === userId);
//     this.selectedUserId.set(selectedUser ? selectedUser.name : "");
//   }

// }
export class App implements OnInit {
 
  selectedUserId?: string;
  private usersService = inject(Users);
  users = this.usersService.users;

  isLoading = this.usersService.isLoading;



  ngOnInit() {
    // this.usersService.getUsers().subscribe((response)=>{
    //   console.log(response);
    // });
    this.usersService.loadUsers()

    this.usersService.loadTasks();
  }

  get selectedUser() {
    return this.users().find((user) => user.id === this.selectedUserId);
  }

  onUserSelect(id: string) {
    this.selectedUserId = id;
  }
}