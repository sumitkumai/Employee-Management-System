import { Component, OnInit } from '@angular/core';
import { Employee } from '../employee';
import { EmployeeService } from '../employee.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-list-employee',
  templateUrl: './list-employee.component.html',
  styleUrl: './list-employee.component.css'
})
export class ListEmployeeComponent implements OnInit{
  employees : Employee[] = [];
  constructor(private employeesService: EmployeeService, private router: Router){}
  ngOnInit(): void {
    this.getEmployees();
  }

  private getEmployees(){
    this.employeesService.getEmployeeList().subscribe(data => {this.employees = data});
  }

  updateEmployee(empId: number){
    this.router.navigate(['/update-employee', empId]);
  }

  deleteEmployee(empId: number){
    this.employeesService.deleteEmployeeById(empId).subscribe(data=>{
      this.getEmployees();
    })
  }

}
