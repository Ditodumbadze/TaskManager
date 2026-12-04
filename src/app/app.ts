import { Component, signal, ViewEncapsulation } from '@angular/core';
import { Header } from './header/header';
import { User } from './user/user';
import { Tasks } from './tasks/tasks';
import { WindowsModal } from './windows-modal/windows-modal';

@Component({
  imports: [Header, User, Tasks, WindowsModal],
  selector: 'body[approot]',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('TaskManager');
}
