import { Component, inject, signal } from '@angular/core';
import { WindowsModalService } from '../service/windowsModalService';
import { TasksContentView } from './tasks-content-view/tasks-content-view'; 
import { TaskFilter } from '../models/add-task-model';
import { Users } from '../service/userService';

@Component({
  selector: 'div[apptasks]',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
  imports: [TasksContentView],
})
export class Tasks {
    protected readonly WMS = inject(WindowsModalService);
    protected readonly usersService = inject(Users);

    selectedFilter = signal<TaskFilter>('ყველა');

    setFilter(event: Event) {
        const value = (event.target as HTMLSelectElement).value;
       if (value === 'ყველა' || value === 'დასრულებული' || value === 'მიმდინარე') {
            this.selectedFilter.set( value as TaskFilter);
        }
    }
}
