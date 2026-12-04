import { Injectable, signal } from "@angular/core";
import type { Task } from "../models/add-task-model";

export type modelview = 'task' | 'login'


@Injectable({
  providedIn: 'root'
})

export class WindowsModalService {

  isActive = signal(false)
  editingTask = signal<Task | null>(null)
  view = signal<modelview>('task')


  openmodal(task: Task | null = null) {
    this.view.set('task')
    this.editingTask.set(task)
    this.isActive.set(true);
  }
  
  openlogin() {
    this.view.set('login')
    this.isActive.set(true)
  }

  closemodal() {
    this.isActive.set(false);
    this.editingTask.set(null);
  }

}