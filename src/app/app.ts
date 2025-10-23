import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { StudentInfoComponent } from './student-info/student-info';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, StudentInfoComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('studentmanagementsystem');
}
