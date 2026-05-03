import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseURL = 'http://localhost:8080/employees';

  constructor(private httpClinet: HttpClient) {}

  getEmployeeList(): Observable<Employee[]> {
    return this.httpClinet.get<Employee[]>(`${this.baseURL}`);
  }

  createEmployee(employee: Employee): Observable<object> {
    return this.httpClinet.post(`${this.baseURL}`, employee);
  }

  updateEmployee(empId: number, employee: Employee): Observable<Employee> {
    return this.httpClinet.put<Employee>(`${this.baseURL}/${empId}`, employee);
  }

  getEmployeeById(empId: number): Observable<Employee>{
    return this.httpClinet.get<Employee>(`${this.baseURL}/${empId}`);
  }

  deleteEmployeeById(empId: number): Observable<Employee>{
    return this.httpClinet.delete<Employee>(`${this.baseURL}/${empId}`);
  }
}
