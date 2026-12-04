import { computed, effect, Injectable, signal } from '@angular/core';
import { UserModal, UserRole } from '../models/user-model';

const DEFAULT_USERS: UserModal[] = [
  {
    id: 0,
    name: 'დიტო',
    lastName: 'დუმბაძე',
    email: 'dumbadzedito@gmail.com',
    mobile: '123456789',
    address: 'ozurgeti',
    role: 'ადმინისტრატორი',
    status: 'აქტიური',
    avatar: 'users/user-1.jpg',
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },
  {
    id: 1,
    name: 'სახელი-1',
    lastName: 'გვარი-1',
    email: 'ელექტრონული_ფოსტა@example.com',
    mobile: '123456789',
    address: 'მისამართი_1',
    role: 'რედაქტორი',
    status: 'აქტიური',
    avatar: 'users/user-2.jpg',
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },
  {
    id: 2,
    name: 'სახელი-2',
    lastName: 'გვარი-2',
    email: 'ელექტრონული_ფოსტა_2@example.com',
    mobile: '123456789',
    address: 'მისამართი_2',
    role: 'მომხმარებელი',
    status: 'არააქტიური',
    avatar: 'users/user-3.jpg',
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },
  {
    id: 3,
    name: 'სახელი-3',
    lastName: 'გვარი-3',
    email: 'ელექტრონული_ფოსტა_3@example.com',
    mobile: '123456789',
    address: 'მისამართი_3',
    role: 'სტაჟიორი',
    status: 'აქტიური',
    avatar: 'users/user-4.jpg',
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },
  {
    id: 4,
    name: 'სახელი-4',
    lastName: 'გვარი-4',
    email: 'ელექტრონული_ფოსტა_4@example.com',
    mobile: '123456789',
    address: 'მისამართი_4',
    role: 'სტაჟიორი',
    status: 'არააქტიური',
    avatar: 'users/user-5.jpg',
    created: '2024-06-10T12:00:00Z',
    updated: '2024-06-10T12:00:00Z',
  },
];

export interface CreateUserInput {
  name: string;
  lastName: string;
  email: string;
  mobile?: string;
  address?: string;
  role: UserRole;
}

@Injectable({
  providedIn: 'root',
})
export class Users {
  private readonly storageKey = 'users';

  readonly Userdata = signal<UserModal[]>(this.loadUsers());
  readonly selectedUserId = signal<number | null>(null);

  readonly selectedUser = computed(() => {
    const id = this.selectedUserId();
    if (id === null) {
      return null;
    }
    return this.Userdata().find(user => user.id === id) ?? null;
  });

  constructor() {
    effect(() => {
      localStorage.setItem(this.storageKey, JSON.stringify(this.Userdata()));
    });
  }

  private loadUsers(): UserModal[] {
    try {
      const saved = localStorage.getItem(this.storageKey);
      if (!saved) {
        return DEFAULT_USERS;
      }
      const parsed = JSON.parse(saved) as UserModal[];
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return DEFAULT_USERS;
      }
      return parsed.map(({ password: _password, ...rest }) => rest);
    } catch {
      return DEFAULT_USERS;
    }
  }

  selectUser(id: number | null) {
    if (id === null) {
      this.selectedUserId.set(null);
      return;
    }
    this.selectedUserId.update(current => (current === id ? null : id));
  }

  toggleUserStatus(id: number) {
    const now = new Date().toISOString();
    this.Userdata.update(users =>
      users.map(user =>
        user.id === id
          ? {
              ...user,
              status: user.status === 'აქტიური' ? 'არააქტიური' : 'აქტიური',
              updated: now,
            }
          : user
      )
    );
  }

  addUser(input: CreateUserInput) {
    const now = new Date().toISOString();
    this.Userdata.update(users => {
      const nextId = users.reduce((maxId, user) => Math.max(maxId, user.id), -1) + 1;
      const avatar = "default.jpg";
      const newUser: UserModal = {
        id: nextId,
        name: input.name.trim(),
        lastName: input.lastName.trim(),
        email: input.email.trim(),
        mobile: input.mobile?.trim() || '—',
        address: input.address?.trim() || '—',
        role: input.role,
        status: 'აქტიური',
        avatar: `users/${avatar}`,
        created: now,
        updated: now,
      };
      return [...users, newUser];
    });
  }

  deleteUser(id: number) {
    this.Userdata.update(users => users.filter(user => user.id !== id));
    if (this.selectedUserId() === id) {
      this.selectedUserId.set(null);
    }
  }
}
