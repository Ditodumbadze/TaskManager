import { Component, inject, signal } from '@angular/core';
import { WindowsModalService } from '../service/windowsModalService';
import { AddTask } from '../add-task/add-task';

@Component({
  imports: [AddTask],
  selector: 'div[appwindowsmodal]',
  styleUrl: './windows-modal.css',
  templateUrl: './windows-modal.html',
})
export class WindowsModal {
  public WMS = inject(WindowsModalService)

}
