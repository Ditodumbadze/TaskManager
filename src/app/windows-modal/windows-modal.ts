import { Component, computed, inject, signal } from '@angular/core';
import { WindowsModalService } from '../service/windowsModalService';
import { AddTask } from '../tasks/add-task/add-task';
import { Login } from '../user/login/login';

@Component({
  imports: [AddTask, Login],
  selector: 'div[appwindowsmodal]',
  styleUrl: './windows-modal.css',
  templateUrl: './windows-modal.html',
})
export class WindowsModal {
  public WMS = inject(WindowsModalService)

}
