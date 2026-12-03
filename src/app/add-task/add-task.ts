import { Component, inject, } from '@angular/core';
import { WindowsModalService } from '../service/windowsModalService';
import { Task } from '../models/add-task-model';
import { newTask } from '../service/taskService';
@Component({
  imports: [],
  selector: 'div[appaddtask]',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {
  private WMS = inject(WindowsModalService)
  private data = inject(newTask)
  readonly editingTask = this.WMS.editingTask

  onSubmit(title: string, description: string, priority: string) {
    const editingTask = this.editingTask();
    if (editingTask) {
      this.data.Taskdata.update(tasks =>
        tasks.map(task =>
          task.id === editingTask.id
            ? { ...task, title, description, priority: priority as Task['priority'] }
            : task
        )
      );
    } else {
      const taskdata: Task = {
        id: this.data.Taskdata().length,
        title: title,
        description: description,
        complete: false,
        priority: priority as Task['priority'],
      }
      console.log(taskdata)
      this.data.Taskdata.update(tasks => [...tasks, taskdata]);
    }
    this.WMS.closemodal();
  }


  onCancel() {
    this.WMS.closemodal();
  }
}
