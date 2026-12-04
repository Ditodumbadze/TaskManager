import { Component, signal } from '@angular/core';
import { NewUser } from '../new-user/new-user';

@Component({
  imports: [ NewUser, ],
  selector: 'div[applogin]',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  isRegisterOpen = signal(false)
}
