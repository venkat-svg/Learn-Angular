import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Employee, Employeesubjectservice } from '../../services/employeesubjectservice';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-subject',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-subject.html',
  styleUrl: './employee-subject.css',
})
export class EmployeeSubject {

  employeeService = inject(Employeesubjectservice);
  employees$!: Observable<Employee[]>;

  newEmployeeName = '';
  newEmployeePosition = '';

  ngOnInit() {
    this.employees$ = this.employeeService.employeeObs;
  }

  addEmployee() {
    if (this.newEmployeeName && this.newEmployeePosition) {
      this.employeeService.addEmployee({
        name: this.newEmployeeName,
        position: this.newEmployeePosition,
      });
      this.newEmployeeName = '';
      this.newEmployeePosition = '';
    }
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id);
  }

  clearAll() {
    this.employeeService.clearEmployees();
  }
}
