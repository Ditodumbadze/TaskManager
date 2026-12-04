import { Component, inject } from '@angular/core';
import { WindowsModalService } from '../service/windowsModalService';

@Component({
  imports: [],
  selector: 'header[appheader]',
  styleUrl: './header.css',
  templateUrl: './header.html',
})
export class Header { 
  private WMS = inject(WindowsModalService);

  openLogin() {
    this.WMS.openlogin();
  }
}
