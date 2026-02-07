import { Pipesdemo } from './../pipesdemo/pipesdemo';
import { Component, signal, ViewEncapsulation } from '@angular/core';
import { Databinding } from '../databinding/databinding';
import { Directives } from '../directives/directives';
import { MyModal } from '../my-modal/my-modal';
import { ProductList } from '../product-list/product-list';
import { UserList } from '../user-list/user-list';
import { ParentDemo } from '../parent-demo/parent-demo';
import { EmployeeCrud } from '../employee-crud/employee-crud';
import { Demo1 } from '../demo1/demo1';
import { Demo2 } from '../demo2/demo2';
import { ClockDemo } from '../clock-demo/clock-demo';
import { EmployeeComponent } from '../employee-component/employee-component';
import { Httpdemo1 } from '../httpdemo1/httpdemo1';
import { CommentList } from '../comment-list/comment-list';
import { ObservableDemo1 } from '../observable-demo1/observable-demo1';
import { ObservableDemo2 } from '../observable-demo2/observable-demo2';
import { ObservableDemo3 } from '../observable-demo3/observable-demo3';
import { EmployeeSubject } from '../employee-subject/employee-subject';
import { SignalDemo1 } from '../signal-demo1/signal-demo1';
import { SignalDemo2 } from '../signal-demo2/signal-demo2';
import { TodoSignal } from '../todo-signal/todo-signal';
import { FormDemo1 } from '../form-demo1/form-demo1';
import { TemplateForm } from '../template-form/template-form';
import { ModelDrivenform } from '../model-drivenform/model-drivenform';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-body',
  imports: [
    // Databinding
    // Directives
    // MyModal
    // ProductList,
    // UserList
    //pipesdemo
    Httpdemo1,CommentList,
    // ObservableDemo1,
    ObservableDemo2,ObservableDemo3,
    EmployeeSubject,SignalDemo1,TodoSignal,FormDemo1,TemplateForm,ModelDrivenform,
        Demo1,RouterOutlet,
    Demo2,
    Pipesdemo,
    ParentDemo,
    EmployeeCrud,
    ClockDemo,
    EmployeeComponent
  ],
  templateUrl: './body.html',
  styleUrl: './body.css',
  encapsulation: ViewEncapsulation.Emulated
})
export class Body {
   flag = true;

}