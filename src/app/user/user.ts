import { Component ,input , computed, output, signal } from '@angular/core';
import { UserType } from '../models';

// interface UserType{
//   id: string;
//   avatar: string;
//   name: string;
// }

@Component({
  selector: 'app-user',
  imports: [],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {

  user = input.required<UserType>();

  // name= input<string>();
  // id= input<string>();
  // avatar= input<string>();
  // imagePath = computed(() => `assets/users/${this.user().avatar}`);
  // imagePath = this.user().avatar;

  


  select = output<string>();

  onSelectUser(){
    this.select.emit(this.user().id);
  }

}
