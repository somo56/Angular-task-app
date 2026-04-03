import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Task } from '../../model/task';
import { Crud } from '../../service/crud';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  taskObj: Task = new Task();
  taskArr: Task[] = [];
  addTaskValue: string = '';
  editTaskValue: string = '';
  currentUser: string = '';
  completedTasks: any[] = [];
  sidebarVisible = false;

  constructor(
    private crudService: Crud,
    private router: Router,
    private cdRef: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.currentUser = localStorage.getItem('currentUser') || '';
    if (!this.currentUser) {
      this.router.navigate(['/']); // Redirect if not logged in
      return;
    }
    this.taskObj = new Task();
    //this.taskArr = [];
    this.editTaskValue = '';
    this.addTaskValue = '';
    this.getAllTask();
    this.loadCompletedTasks();
    this.resetFields();
  }

  resetFields(): void {
    this.addTaskValue = '';
    this.editTaskValue = '';
    this.taskObj = new Task();
  }

  getAllTask() {
    this.crudService.getAllTask().subscribe({
      next: (res) => {
        this.taskArr = res;
        this.cdRef.detectChanges();
      },
      error: () => {
        alert('Unable to get list of tasks');
      },
    });
  }
  addTask() {
    if (!this.addTaskValue.trim()) {
      alert('Please enter a task name');
      return;
    }

    // Create a new task object for each add, to avoid reference issues
    const newTask = new Task();
    newTask.task_name = this.addTaskValue.trim();
    newTask.userName = localStorage.getItem('currentUser')!;

    // Clear the input right away to give instant feedback
    this.addTaskValue = '';

    this.crudService.addTask(newTask).subscribe({
      next: () => {
        this.getAllTask();
      },
      error: (err) => {
        alert(err);
        this.addTaskValue = newTask.task_name;
      },
    });
  }
  editTask() {
    this.taskObj.task_name = this.editTaskValue.trim();
    this.taskObj.userName = this.currentUser;
    this.crudService.editTask(this.taskObj).subscribe({
      next: () => this.ngOnInit(),
      error: () => alert('Failed to update task'),
    });
  }

  deleteTask(etask: Task) {
    console.log('Attempting to delete:', etask);
    this.crudService.deleteTask(etask).subscribe({
      next: () => {
        console.log('Deleted:', etask);
        this.getAllTask(); // Reload from backend
        // alert('Task deleted successfully');
        // this.taskArr = this.taskArr.filter((task) => task.id !== etask.id);
        // this.cdRef.detectChanges();
        // alert('Task deleted successfully');
      },
      error: (err) => {
        console.error('Delete error:', err);
        alert('Failed to delete.');
      },
    });
  }

  call(etask: Task) {
    this.taskObj = etask;
    this.editTaskValue = etask.task_name;
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/']);
  }
  completeTask(task: any) {
    task.userName = this.currentUser;
    this.completedTasks.push(task);
    this.taskArr = this.taskArr.filter((t) => t !== task);
    this.saveCompletedTasks();

    this.crudService.deleteTask(task).subscribe({
      next: () => console.log('Task marked complete and deleted from backend'),
      error: (err) => console.error('Error deleting completed task:', err),
    });
  }
  saveCompletedTasks(): void {
    localStorage.setItem('completedTasks', JSON.stringify(this.completedTasks));
  }

  loadCompletedTasks(): void {
    const stored = localStorage.getItem('completedTasks');
    this.completedTasks = stored ? JSON.parse(stored) : [];
  }

  clearCompleted(): void {
    this.completedTasks = [];
    localStorage.removeItem('completedTasks');
  }

  deleteCompletedTask(task: Task) {
    this.completedTasks = this.completedTasks.filter((t) => t !== task);
    this.saveCompletedTasks();
  }
  get completedTasksForCurrentUser() {
    return this.completedTasks.filter((t) => t.userName === this.currentUser);
  }
  openSettings() {
    console.log('Settings clicked');
    // You can open a modal or navigate to a settings page
  }
  saveSettings() {
    console.log('Settings saved:', this.currentUser);
    // Add logic to save user settings here
  }
}
