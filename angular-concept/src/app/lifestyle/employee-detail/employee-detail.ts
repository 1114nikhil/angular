import { ChangeDetectorRef, Component, ElementRef, inject, Input, signal, SimpleChanges, ViewChild } from '@angular/core';
import { Employee, EmployeeService } from '../service/employee-service';
import { Subscription } from 'rxjs';

@Component({
  imports: [],
  selector: 'app-employee-detail',
  styleUrl: './employee-detail.scss',
  templateUrl: './employee-detail.html',
})
export class EmployeeDetail {

  
  @Input() empId!: number;

//  zoneless old way
// private cdr=inject(ChangeDetectorRef)
  // constructor(private employeeService:EmployeeService,private employeeSubscription:Subscription){}
  
@ViewChild('employeeName')
employeeName!: ElementRef<HTMLInputElement>;
  private employeeService = inject(EmployeeService);

  private employeeSubscription?: Subscription;

  // employee?: Employee;
  // zoneless new way
  employee=signal<Employee | undefined>(undefined)

  // 1. ngOnChanges
  ngOnChanges(changes: SimpleChanges): void {

    console.log('1. ngOnChanges');

    if (changes['empId']) {

      console.log(
        'Previous ID:',
        changes['empId'].previousValue
      );

      console.log(
        'Current ID:',
        changes['empId'].currentValue
      );

      this.loadEmployee();
    }
  }

  // 2. ngOnInit
  ngOnInit(): void {
    console.log('2. ngOnInit');

    console.log('Employee component initialized');
    this.loadEmployee();
  }

  // 3. ngDoCheck
  ngDoCheck(): void {
    console.log('3. ngDoCheck');
  }

  // 4. ngAfterContentInit
  ngAfterContentInit(): void {
    console.log('4. ngAfterContentInit');
  }

  // 5. ngAfterContentChecked
  ngAfterContentChecked(): void {
    console.log('5. ngAfterContentChecked');
  }

  // 6. ngAfterViewInit
  ngAfterViewInit(): void {
    console.log('6. ngAfterViewInit');

    console.log(
      'Employee input:',
      this.employeeName?.nativeElement
    );
  }

  // 7. ngAfterViewChecked
  ngAfterViewChecked(): void {
    console.log('7. ngAfterViewChecked');
  }

  // API call
  private loadEmployee(): void {

    // Cancel previous request subscription if necessary
    this.employeeSubscription?.unsubscribe();
    //zoneless new way
    this.employee.set(undefined)
    this.employeeSubscription =
      this.employeeService
        .getEmployee(this.empId)
        .subscribe({
          next: (response) => {
            //zoneless new way
            this.employee.set(response.data)
            //zoneless old way
            //this.employee = response.data;
            // this.cdr.markForCheck()
            console.log('Employee loaded:', response);
          },
          error: (error) => {
            console.error('API Error:', error);
          }
        });
  }

  // 8. ngOnDestroy
  ngOnDestroy(): void {

    console.log('8. ngOnDestroy');

    this.employeeSubscription?.unsubscribe();

    console.log('Employee component destroyed');
  }
}
