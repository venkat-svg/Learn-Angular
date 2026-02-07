import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-databinding',
  imports: [
    FormsModule, CommonModule
  ],
  templateUrl: './databinding.html',
  styleUrl: './databinding.css',
})
export class Databinding {
  userName: string = 'prabhas';
  img_url: string = 'https://w0.peakpx.com/wallpaper/584/181/HD-wallpaper-prabhas-ki-smile-prabhas-ki-smile.jpg';
  flag: boolean = true;
  max_length: number = 50;

  toggleFlag() {
    this.flag = !this.flag;
  }
  viewPara: boolean = true;

  togglePara() {
    this.viewPara = !this.viewPara;
  }

    // ---------------- TASK 2 ----------------
  // maxlength = 100 + remaining characters
  textValue1: string = '';
  maxLimit1: number = 100;
  remaining1: number = 100;

  updateTask2() {
    this.remaining1 = this.maxLimit1 - this.textValue1.length;
  }


  // ---------------- TASK 3 ----------------
  // NO maxlength + show word count + char count
  textValue2: string = '';
  charCount1: number = 0;
  wordCount1: number = 0;

  updateTask3() {

    // character count
    this.charCount1 = this.textValue2.length;

    // word count
    let trimmed = this.textValue2.trim();

    if (trimmed === '') {
      this.wordCount1 = 0;
    } else {
      let words = trimmed.split(/\s+/);
      this.wordCount1 = words.length;
    }
  }
  // ---------------- TASK 4 ----------------
  states: string[] = ['New Jersey', 'New York', 'California', 'Texas', 'Florida'];
  selectedState: string = '';
// ---------------- TASK 5 ----------------
  inputType: string = 'password';

  toggleInputType() {
    if (this.inputType === 'password') {
      this.inputType = 'text';
    } else {
      this.inputType = 'password';
    }
  }
  // ---------------- TASK 6 ----------------
  count: number = 0;

  increment(): void {
    this.count++;
  }

  decrement(): void {
    this.count--;
  }

  reset(): void {
    this.count = 0;
  }
  // ---------------- TASK 7 ----------------
  celsius: number = 0;
  fahrenheit: number = 32;
  
  convertToFahrenheit() {
    this.fahrenheit = (this.celsius * 9/5) + 32;
  }
  convertToCelsius() {
    this.celsius = (this.fahrenheit - 32) * 5/9;
  }
  // --------------- TASK 8 ----------------
    num1: number = 0;
  num2: number = 0
  operator: string = '+';
  result: number = 0;
  
  calculate() {
    switch(this.operator) {
      case '+':
        this.result = this.num1 + this.num2;
        break;
      case '-':
        this.result = this.num1 - this.num2;
        break;
      case '*':
        this.result = this.num1 * this.num2;
        break;
      case '/':
        if (this.num2 !== 0) {
          this.result = this.num1 / this.num2;
        } else {
          this.result = NaN; // Handle division by zero
        }
        break;
    }
  }
  // --------------- TASK 9 ----------------
  fontSize: number = 16;

  increaseFontSize() {
    this.fontSize += 2;
  }

  decreaseFontSize() {
    this.fontSize -= 2;
  }
  // --------------- TASK 10 ----------------
  bgColor: string = '';
  selectedColor: string = 'white';

  
}
