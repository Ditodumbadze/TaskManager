import { Component, computed, inject, input } from '@angular/core';
import { Task, TaskFilter } from '../../models/add-task-model';
import { WindowsModalService } from '../../service/windowsModalService';
import { newTask } from '../../service/taskService';
import { Users } from '../../service/userService';
import { UserModal } from '../../models/user-model';

@Component({
  imports: [],
  selector: 'div[apptaskscontentview]',
  styleUrl: './tasks-content-view.css',
  templateUrl: './tasks-content-view.html',
})
export class TasksContentView {
  private data = inject(newTask);
  private WMS = inject(WindowsModalService);
  private usersService = inject(Users);

  tasksdata = this.data.Taskdata;

  filter = input<TaskFilter>('ყველა');

  private readonly usersById = computed(() => {
    const map = new Map<number, UserModal>();
    for (const user of this.usersService.Userdata()) {
      map.set(user.id, user);
    }
    return map;
  });

  visibleTasks = computed(() => {
    const selectedUserId = this.usersService.selectedUserId();
    return this.tasksdata().filter(task => {
      if (selectedUserId !== null && task.userId !== selectedUserId) {
        return false;
      }
      switch (this.filter()) {
        case 'დასრულებული': return task.complete;
        case 'მიმდინარე': return !task.complete;
        default: return true;
      }
    });
  });

  getAssignedUser(userId?: number | null): UserModal | undefined {
    if (userId == null) {
      return undefined;
    }
    return this.usersById().get(userId);
  }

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
