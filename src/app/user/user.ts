import { Component, inject } from '@angular/core';
import { Users } from '../service/userService';

@Component({
  imports: [],
  selector: 'div[appuser]',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  private data = inject(Users)

  userdata = this.data.Userdata

  UserActiveStatusFilter() {
    return this.userdata().filter(userdata => userdata.status === 'აქტიური')
  }
  
 }
