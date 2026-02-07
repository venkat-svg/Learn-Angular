import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { validate } from '@angular/forms/signals';
import { from, interval, map } from 'rxjs';


@Component({
  selector: 'app-observable-demo1',
  imports: [CommonModule],
  templateUrl: './observable-demo1.html',
  styleUrl: './observable-demo1.css',
})
export class ObservableDemo1 {
  //observable = publisher , consumer
  ngonInit() {
   // this.from_demo1();
   this.interval_demo();
  }
  interval_demo() {
    throw new Error('Method not implemented.');
  }
  from_demo() {
  }
  numPublisher = interval(1000); //publisher

  //create publisher from another publisher
  even_num_publisher = this.numPublisher.pipe(map(ele => ele % 2 === 0));

  //create publisher from another publisher
  square_publisher = this.numPublisher.pipe(map(ele => ele * ele));

  //create a digital clock
  // time$ =
  // this.interval_demo() {
  //   if (this.numPublisher) {
  //     this.numPublisher.subscribe((val: any) => console.log('value from interval publisher: ', val));
  //   }

  from_demo1() {
 let  cars = ['BMW', 'TaTa', 'Honda', 'Lexus'];
  const carsPublisher = from(cars); //publisher
  carsPublisher.subscribe({
    next: (val: any) => {
      console.log('next value is: ', val);
    },
    error: (err) => {
      console.log('error is: ', err);
    },
    complete: () => {
      console.log('All Data completed');
    },
  });
    }
  }
function from_demo1() {
  throw new Error('Function not implemented.');
}


