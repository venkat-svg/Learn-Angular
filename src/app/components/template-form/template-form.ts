import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';


@Component({
  selector: 'app-template-form',
  imports: [FormsModule,CommonModule,ReactiveFormsModule

  ],
  templateUrl: './template-form.html',
  styleUrl: './template-form.css',
})
export class TemplateForm {
user = {
    "firstName": "Pavan",
    "lastName": "",
    "email": "",
    "address": {
      "city": "",
      "state": "",
      "Pincode": ""
    }
  };
  submitMyForm(formData: any) {
    console.log(formData);
  }
}
