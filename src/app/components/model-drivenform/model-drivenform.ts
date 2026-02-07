import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormGroup, ReactiveFormsModule,Validators,FormControl, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-model-drivenform',
  imports: [ ReactiveFormsModule,CommonModule],
  templateUrl: './model-drivenform.html',
  styleUrl: './model-drivenform.css',
})
export class ModelDrivenform {
  registerForm!: FormGroup;

  constructor( private fb:FormBuilder) {
  //   this.registerForm = new FormGroup({
  //     firstName: new FormControl('Virat', [Validators.required, Validators.minLength(5)]),
  //     lastName: new FormControl('Kohli', [Validators.required]),
  //     email: new FormControl('', [Validators.required]),
  //     address: new FormGroup({
  //       city: new FormControl(),
  //       state: new FormControl(),
  //       pincode: new FormControl(),
  //     })
  //   }, { validators: [Validators.required], updateOn: "blur" })
  // }

  this.registerForm = this.fb.group({
      firstName: ['Virat', [Validators.required, Validators.minLength(5)]],
      lastName: ['Kohli', [Validators.required]],
      email: ['virat@gmail.com', [Validators.required]],
      address: this.fb.group({
        city: [],
        state: [],
        pincode: []
      })
    });
  }

  submitMyForm() {
    console.log(this.registerForm)
  }

  updateFormData() {
    // this.registerForm.patchValue({ firstName: "Venkat" });
    this.registerForm.setValue({ firstName: "Venkat" });

  }
  }
