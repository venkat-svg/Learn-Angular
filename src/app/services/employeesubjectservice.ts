import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
export interface Employee {
  id: number;
  name: string;
  position: string;
}
const initialEmployees: Employee[] = [
  { id: 1, name: 'Alice', position: 'Developer' },
  { id: 2, name: 'Bob', position: 'Designer' },
];

@Injectable({
  providedIn: 'root',
})
export class Employeesubjectservice {
  private employeeSubject = new BehaviorSubject<Employee[]>(initialEmployees);
  readonly employeeObs = this.employeeSubject.asObservable(); // components can subscribe
  private employeeArr: Employee[] = this.employeeSubject.value;
  private nextId = 3;

  addEmployee(employee: Omit<Employee, 'id'>) {
    const newEmployee: Employee = { id: this.nextId++, ...employee };
    this.employeeArr.push(newEmployee);
    this.employeeSubject.next([...this.employeeArr]);
  }

  deleteEmployee(id: number) {
    this.employeeArr = this.employeeArr.filter(emp => emp.id !== id);
    this.employeeSubject.next([...this.employeeArr]);
  }

  clearEmployees() {
    this.employeeArr = [];
    this.employeeSubject.next([...this.employeeArr]);
  }
  

}
