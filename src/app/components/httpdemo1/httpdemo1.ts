import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-httpdemo1',
  imports: [],
  templateUrl: './httpdemo1.html',
  styleUrl: './httpdemo1.css',
})
export class Httpdemo1 {
  user_api_url = 'https://jsonplaceholder.typicode.com/users';
  constructor(private httpClient: HttpClient) {
  }

  ngOnInit() {
    // this.fetchData_javascript()
    this.fetchData_angular()
  }

  fetchData_javascript() { // fetch() return promise
    fetch(this.user_api_url).then(
      (response) => {
        response.json().then(finalResponse => {
          console.log(finalResponse)
        },
          (finalErr) => {
            console.log(finalErr)
          })
      },
      (err) => {
        console.log(err)
      }
    )
  }

  fetchData_angular(){ // httpClient.get() returns observable
   /* this.httpClient.get(this.user_api_url).subscribe(
      (response)=>{ console.log(response)},
      (error) => console.log("Something went wrong ",error),
      () => {console.log("Completed!")}
    )
  }}*/

  //new way
  this.httpClient.get(this.user_api_url).subscribe({
  next: (response) => { console.log(response) },
  error: (error) => console.log("Something went wrong ", error),
  complete: () => { console.log("Completed!") }
})
  }
}
