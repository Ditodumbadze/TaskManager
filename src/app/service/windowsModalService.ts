import { Injectable, signal } from "@angular/core";
import type { Task } from "../models/add-task-model";
@Injectable({
    providedIn: 'root'
  })

export class WindowsModalService {

  isActive = signal(false)
  editingTask = signal<Task | null>(null)


  openmodal( task: Task | null = null) {
    this.editingTask.set(task)
    this.isActive.set(true);
  }

  closemodal() {
    this.isActive.set(false);
    this.editingTask.set(null);
  }

}