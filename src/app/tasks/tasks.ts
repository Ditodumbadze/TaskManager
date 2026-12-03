import { Component, inject, signal } from '@angular/core';
import { WindowsModalService } from '../service/windowsModalService';
import { TasksContentView } from '../tasks-content-view/tasks-content-view';
import { TaskFilter } from '../models/add-task-model';

@Component({
  selector: 'div[apptasks]',
  styleUrl: './tasks.css',
  templateUrl: './tasks.html',
  imports: [TasksContentView],
})
export class Tasks {
    private WMS = inject(WindowsModalService)

    selectedFilter = signal<TaskFilter>('ყველა');

    setFilter(event: Event) {
        const value = (event.target as HTMLSelectElement).value;
       if (value === 'ყველა' || value === 'დასრულებული' || value === 'მიმდინარე') {
            this.selectedFilter.set( value as TaskFilter);
        }
    }
}
