import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeParent } from './lifestyle/employee-parent/employee-parent';

@Component({
  imports: [RouterOutlet, EmployeeParent],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('angular-concept');
}
