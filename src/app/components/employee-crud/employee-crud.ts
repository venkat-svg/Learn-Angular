import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import Swal from 'sweetalert2';
import Snackbar from 'awesome-snackbar';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrash, faEye, faStar } from '@fortawesome/free-solid-svg-icons';


import { EmployeeChild1 } from '../employee-child1/employee-child1';
import { EmployeeChild2} from '../employee-child2/employee-child2';

@Component({
  selector: 'app-employee-crud',
  standalone: true,
  imports: [CommonModule, FormsModule, FontAwesomeModule, EmployeeChild1, EmployeeChild2],
  templateUrl: './employee-crud.html',
  styleUrl: './employee-crud.css',
})
export class EmployeeCrud {

  readonly EMPLOYEE_ADDED_MSG = 'Employee Added Successfully';

  faTrash = faTrash;
  faEye = faEye;
  faStar = faStar;

  employees = [
    { id: 1, name: 'John', email: 'john@gmail.com', phone: '9999999999', dept: 'IT', city: 'New York' },
    { id: 2, name: 'Priya', email: 'priya@gmail.com', phone: '8888888888', dept: 'HR', city: 'New Jersey' },
    { id: 3, name: 'Rahul', email: 'rahul@gmail.com', phone: '7777777777', dept: 'Finance', city: 'Texas' },
  ];

  newEmp = {
    name: '',
    email: '',
    phone: '',
    dept: '',
    city: ''
  };

  selectedEmployee: any = null;

  viewEmployee(emp: any) {
    this.selectedEmployee = emp;

    const modal = new (window as any).bootstrap.Modal(
      document.getElementById('viewModal')
    );
    modal.show();
  }

  deleteEmployee(emp: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'Do you want to delete this employee?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, Delete'
    }).then(result => {
      if (result.isConfirmed) {
        this.employees = this.employees.filter(e => e.id !== emp.id);
      }
    });
  }

  addEmployee() {
    const id = this.employees.length
      ? Math.max(...this.employees.map(e => e.id)) + 1
      : 1;

    this.employees.push({
      id,
      ...this.newEmp
    });

    this.newEmp = { name: '', email: '', phone: '', dept: '', city: '' };

    new Snackbar(this.EMPLOYEE_ADDED_MSG, {
      position: 'top-center',
      timeout: 3000,
      theme: 'light'
    });
  }
}