import { Component, inject } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-component',
  imports: [FormsModule],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css',
})
export class EmployeeComponent {
  employeeService = inject(EmployeeService);

  employees:any [] = [];
  selectedOption = 'all';

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    if (this.selectedOption === 'all') {
      this.employees = this.employeeService.getAllEmployees();
    } 
    else if (this.selectedOption === 'male') {
      this.employees = this.employeeService.getMaleEmployees();
    } 
    else {
      this.employees = this.employeeService.getFemaleEmployees();
    }
  }

}