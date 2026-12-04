import { Component, computed, inject, signal } from '@angular/core';
import { Users } from '../service/userService';
import { newTask } from '../service/taskService';
import { UserRole, UserStatusFilter } from '../models/user-model';

@Component({
  imports: [],
  selector: 'div[appuser]',
  styleUrl: './user.css',
  templateUrl: './user.html',
})
export class User {
  private readonly data = inject(Users);
  private readonly taskService = inject(newTask);

  readonly userdata = this.data.Userdata;
  readonly selectedUserId = this.data.selectedUserId;
  readonly selectedUser = this.data.selectedUser;

  readonly searchQuery = signal('');
  readonly statusFilter = signal<UserStatusFilter>('ყველა');
  readonly isAddFormOpen = signal(false);

  readonly statusOptions: UserStatusFilter[] = ['ყველა', 'აქტიური', 'არააქტიური'];

  readonly activeCount = computed(
    () => this.userdata().filter(user => user.status === 'აქტიური').length
  );

  readonly taskCountsByUser = computed(() => {
    const counts = new Map<number, { total: number; pending: number }>();
    for (const task of this.taskService.Taskdata()) {
      if (task.userId == null) continue;
      const entry = counts.get(task.userId) ?? { total: 0, pending: 0 };
      entry.total += 1;
      if (!task.complete) {
        entry.pending += 1;
      }
      counts.set(task.userId, entry);
    }
    return counts;
  });

  readonly filteredUsers = computed(() => {
    const query = this.searchQuery().trim().toLowerCase();
    const status = this.statusFilter();

    return this.userdata().filter(user => {
      if (status !== 'ყველა' && user.status !== status) {
        return false;
      }
      if (!query) {
        return true;
      }
      const fullName = `${user.name} ${user.lastName}`.toLowerCase();
      return (
        fullName.includes(query) ||
        user.role.toLowerCase().includes(query) ||
        user.email.toLowerCase().includes(query)
      );
    });
  });

  onSearch(event: Event) {
    this.searchQuery.set((event.target as HTMLInputElement).value);
  }

  setStatusFilter(filter: UserStatusFilter) {
    this.statusFilter.set(filter);
  }

  onSelectUser(id: number | null) {
    this.data.selectUser(id);
  }

  onToggleStatus(id: number) {
    this.data.toggleUserStatus(id);
  }

  onDeleteUser(id: number) {
    this.data.deleteUser(id);
    this.taskService.Taskdata.update(tasks =>
      tasks.map(task => (task.userId === id ? { ...task, userId: null } : task))
    );
  }



  getTaskCount(userId: number): number {
    return this.taskCountsByUser().get(userId)?.total ?? 0;
  }

  getPendingTaskCount(userId: number): number {
    return this.taskCountsByUser().get(userId)?.pending ?? 0;
  }

}
