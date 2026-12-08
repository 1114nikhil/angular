import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface Employee{
    id: number;
  email: string;
  first_name: string;
  last_name: string;
}

export interface EmployeeResponse {
  data: Employee;
}
@Injectable({
    providedIn:'root'
})
export class EmployeeService {
  private http = inject(HttpClient);
    // constructor(private http:HttpClient){}

    getEmployee(id:number):Observable<EmployeeResponse>{
        return this.http.get<EmployeeResponse>(`https://reqres.in/api/users/${id}`);
    }
}
