import { CommonModule } from '@angular/common';
import { Component, EventEmitter } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
@Component({
  selector: 'app-employee-child2',
  imports: [FontAwesomeModule, CommonModule],
  templateUrl: './employee-child2.html',
  styleUrl: './employee-child2.css',
  inputs: ['employees', 'faStar', 'faEye', 'faTrash'],
  outputs: ['view', 'del'],
})
export class EmployeeChild2 {
  // inputs
  employees: any[] = [];
  faStar: any;
  faEye: any;
  faTrash: any;

  // outputs
  view = new EventEmitter<any>();
  del = new EventEmitter<any>();

}
