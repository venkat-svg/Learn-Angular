import { CommonModule } from '@angular/common';
import { Component, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-child1',
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-child1.html',
  styleUrl: './employee-child1.css',
  inputs: ['newEmp'],
  outputs: ['add'],
})
export class EmployeeChild1 {
   newEmp: any;
  add = new EventEmitter<void>();
}
