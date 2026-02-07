import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Clockservice {
  private timerId: number | undefined;
  private currentTime: Date = new Date();

  constructor() {
    this.start();
  }
  start() {
    this.timerId = setInterval(() => {
      this.currentTime = new Date();
    }, 1000);
  }
  getCurrentTime(){
    return this.currentTime;
  }
  ngOnDestroy(){
    clearInterval(this.timerId);
  }    }
