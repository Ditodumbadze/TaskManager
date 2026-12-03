import { Component, computed, inject, input } from '@angular/core';
import {  Task, TaskFilter, } from '../models/add-task-model';
import { WindowsModalService } from '../service/windowsModalService';
import { newTask } from '../service/taskService';

@Component({
  imports: [],
  selector: 'div[apptaskscontentview]',
  styleUrl: './tasks-content-view.css',
  templateUrl: './tasks-content-view.html',
})
export class TasksContentView {
  private data = inject(newTask)
  private WMS = inject(WindowsModalService)

  tasksdata = this.data.Taskdata

  filter = input<TaskFilter>('ყველა');

  visibleTasks = computed(() => {
    return this.tasksdata().filter(task => {
      switch (this.filter()) {
        case 'დასრულებული': return task.complete;
        case 'მიმდინარე': return !task.complete;
        default: return true;
      }
    });
  });

  onEdit(task: Task) {
    this.WMS.openmodal(task);
  }

  onDelete(id: number) {
    this.data.Taskdata.update(tasks => tasks.filter(task => task.id !== id));
  }

  onComplete(id: number) {
    this.data.Taskdata.update(tasks => tasks.map(task => {
      if (task.id === id) {
        return { ...task, complete: !task.complete };
      }
      return task;
    }));
  }


}
