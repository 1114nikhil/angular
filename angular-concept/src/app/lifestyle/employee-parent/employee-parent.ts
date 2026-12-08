import { Component } from '@angular/core';
import { EmployeeDetail } from '../employee-detail/employee-detail';

@Component({
  imports: [EmployeeDetail],
  standalone:true,
  selector: 'app-employee-parent',
  styleUrl: './employee-parent.scss',
  templateUrl: './employee-parent.html',
})
export class EmployeeParent {

  empId = 1;

  showEmployee = true;

  changeEmployee(): void {
    this.empId = 2;
  }

  toggleEmployee(): void {
    this.showEmployee = !this.showEmployee;}
}
