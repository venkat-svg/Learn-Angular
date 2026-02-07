import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  employees = [
    { id: 1, name: 'Alice', gender: 'female', role: 'Developer' },
    { id: 2, name: 'Bob', gender: 'male', role: 'Tester' },
    { id: 3, name: 'Charlie', gender: 'male', role: 'Manager' },
    { id: 4, name: 'Diana', gender: 'female', role: 'Designer' }
  ];

  getAllEmployees() {
    return this.employees;
  }

  getMaleEmployees() {
    return this.employees.filter(emp => emp.gender === 'male');
  }

  getFemaleEmployees() {
    return this.employees.filter(emp => emp.gender === 'female');
  }
}