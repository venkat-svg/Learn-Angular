import { Component, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { concat, concatMap, forkJoin, mergeMap, of } from 'rxjs';

@Component({
  selector: 'app-observable-demo2',
  imports: [],
  templateUrl: './observable-demo2.html',
  styleUrl: './observable-demo2.css',
})
export class ObservableDemo2 {
  httpClient = inject(HttpClient); // Dependency Injection

  ngOnInit() {
    this.forkJoin_demo();
    // this.mergeMap_demo();
  this.concat_demo();}
  forkJoin_demo() {
  //   const user_obs = this.httpClient.get('https://jsonplaceholder.typicode.com/users/1');
  //   const comment_obs = this.httpClient.get('https://jsonplaceholder.typicode.com/comments?postId=1');
  //   const todo_obs = this.httpClient.get('https://jsonplaceholder.typicode.com/todos?userId=1');

  //   forkJoin([user_obs, comment_obs]).subscribe(
  //     responseArr => {
  //       console.log(responseArr)
  //     }
  //     err => {
  //       console.log('1 of the api failed')
  //     }
  //   );
  // }

}
mergeMap_demo() {
  const users = of(1,2,3,4,5);// user is observable

  // users.subscribe(userId => {
  //   this.httpClient.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
  //   .subscribe(userInfo => {
  //     console.log(userInfo)
  //   })
  // });//subscribe inside subscribe - 

  users.pipe(mergeMap((userId) => {
    return this.httpClient.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
  })).subscribe((userResponse) => {
    console.log(userResponse);
  })
}

concat_demo() {
  const users = of(1,2,3,4,5);// user is observable
  users.pipe(concatMap((userId) => {
    return this.httpClient.get(`https://jsonplaceholder.typicode.com/users/${userId}`)
  })).subscribe((userResponse) => {
    console.log(userResponse);
  })
}
}

   