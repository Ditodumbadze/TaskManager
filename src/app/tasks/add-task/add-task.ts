import { Component, computed, inject } from '@angular/core';
import { WindowsModalService } from '../../service/windowsModalService';
import { Task } from '../../models/add-task-model';
import { newTask } from '../../service/taskService';
import { Users } from '../../service/userService';

@Component({
  imports: [],
  selector: 'div[appaddtask]',
  styleUrl: './add-task.css',
  templateUrl: './add-task.html',
})
export class AddTask {
  private WMS = inject(WindowsModalService);
  private data = inject(newTask);
  private usersService = inject(Users);

  readonly editingTask = this.WMS.editingTask;
  readonly users = this.usersService.Userdata;
  readonly defaultUserId = computed(() => {
    const editing = this.editingTask();
    if (editing) {
      return editing.userId ?? '';
    }
    return this.usersService.selectedUserId() ?? '';
  });

  onSubmit(title: string, description: string, priority: string, assigneeValue: string) {
    const userId = assigneeValue === '' ? null : Number(assigneeValue);
    const editingTask = this.editingTask();
    if (editingTask) {
      this.data.Taskdata.update(tasks =>
        tasks.map(task =>
          task.id === editingTask.id
            ? { ...task, title, description, priority: priority as Task['priority'], userId }
            : task
        )
      );
    } else {
      const nextId = this.data.Taskdata().reduce((maxId, t) => Math.max(maxId, t.id), -1) + 1;
      const taskdata: Task = {
        id: nextId,
        title,
        description,
        complete: false,
        priority: priority as Task['priority'],
        userId,
      };
      this.data.Taskdata.update(tasks => [...tasks, taskdata]);
    }
    this.WMS.closemodal();
  }

  onCancel() {
    this.WMS.closemodal();
  }
}
