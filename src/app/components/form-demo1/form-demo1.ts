import { Component } from '@angular/core';
import { Demo1 } from '../demo1/demo1';
import  { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-form-demo1',
  imports: [FormsModule
  ],
  templateUrl: './form-demo1.html',
  styleUrl: './form-demo1.css',
})
export class FormDemo1 {
name ='venkat';
age = 26;

}
