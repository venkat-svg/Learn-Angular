
import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-directives',
  imports: [
    FormsModule,
    CommonModule
  ],
  templateUrl: './directives.html',
  styleUrl: './directives.css',
})
export class Directives {
  num: number = 4;
  cars: string[] = ['Tata', 'Honda', 'Maruti', 'Hyundai', 'Toyota'];
  selectedCar: string = '';
  user = { firstName: 'Virat', lastName: 'Kohli' };
  isActive: boolean = true;

  employees = [
    { "eId": 101, "name": "sanjay", "sal": 5000, "gender": "male" },
    { "eId": 104, "name": "geeta", "sal": 8000, "gender": "female" },
    { "eId": 103, "name": "sameer", "sal": 7000, "gender": "male" },
    { "eId": 102, "name": "sita", "sal": 9000, "gender": "female" },
    { "eId": 105, "name": "deepak", "sal": 8000, "gender": "male" }
  ];

  myStyle1 = {
    color: 'red',
    backgroundColor: 'green',
    border: '3px dashed yellow',
    margin: '10px'
  }
  myStyle2 = {
    color: 'blue',
    backgroundColor: 'red',
    border: '5px dotted purple',
    margin: '10px'
  }
  myFunction1() {
    return this.num % 2 == 0 ? this.myStyle1 : this.myStyle2;
  }

  tasks = [
    { id: 1, title: 'Complete Angular  assignment', completed: false },
    { id: 2, title: 'Review pill requests', completed: true },
    { id: 3, title: 'Prepare project report', completed: false },
    { id: 4, title: 'Attend team meeting', completed: true },
    { id: 5, title: 'Update documentation', completed: false },
  ];

  filterStatus: string = 'All';
  filteredTasks: any[] = [];

  ngOnInit() {
    this.applyTaskFilter(); // initial load
  }

  toggleTask(task: any) {
    task.completed = !task.completed;
    this.applyTaskFilter(); // refresh list based on dropdown
  }

  onFilterChange() {
    this.applyTaskFilter();
  }

  applyTaskFilter() {
    if (this.filterStatus === 'All') {
      this.filteredTasks = this.tasks;
    } else if (this.filterStatus === 'Completed') {
      this.filteredTasks = this.tasks.filter(t => t.completed === true);
    } else {
      this.filteredTasks = this.tasks.filter(t => t.completed === false);
    }
  
  
  
  }cartItems = [
	  { id: 1, name: 'Wireless Headphones', price: 2499, qty: 1},
	  { id: 2, name: 'Smart Watch', price: 4999, qty: 2 },
	  { id: 3, name: 'Bluetooth Speaker', price: 1999, qty: 1 },
	  { id: 4, name: 'Power Bank', price: 1299, qty: 3 }
	];
 increaseqty(item: any){
    item.qty++;
  }

  decreaseqty(item: any){
    if(item.qty > 0){
    item.qty--;
    } 
  }

  gettotalprice(){
    let total=0;
    for(let item of this.cartItems){
      total+=item.price * item.qty;
    }
    return total;
  }}