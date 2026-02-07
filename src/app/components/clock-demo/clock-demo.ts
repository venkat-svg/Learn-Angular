import { Component, inject } from '@angular/core';
import { Clockservice } from '../../services/clockservice';

@Component({
  selector: 'app-clock-demo',
  imports: [],
  templateUrl: './clock-demo.html',
  styleUrl: './clock-demo.css',
})
export class ClockDemo {

  clockservice = inject(Clockservice);//dependency injection

  //constructor(private clockservice: Clockservice) {Dependency injection
  //}

  ngOnInit() {
    console.log(this.clockservice.getCurrentTime());
  }
}
