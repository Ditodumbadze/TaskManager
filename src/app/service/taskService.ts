import { effect, Injectable, signal } from "@angular/core";
import { Task } from "../models/add-task-model";

@Injectable({
  providedIn: 'root'
})

export class newTask {
  private readonly storageKey = 'tasks';

  Taskdata = signal<Task[]>(this.loadTasks());

constructor() {
  effect(() => {
    localStorage.setItem(
      this.storageKey, 
      JSON.stringify(this.Taskdata()));
  })
}

private loadTasks(): Task[] {
  const saved = localStorage.getItem(this.storageKey);
  return saved ? JSON.parse(saved) as Task[] : [];
}
}