import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Observable } from 'rxjs';
@Component({
  selector: 'app-api',
  imports: [],
  templateUrl: './api.html',
  styleUrl: './api.css',
})
export class Api {
  myObservable = new Observable((res) => {
    res.next("First Task")
    res.next("Second Task")
  })
  
  constructor(private http:HttpClient)
  {
    this.http.get('https://jsonplaceholder.typicode.com/todos/').subscribe((res) =>{
      console.log(res)
    })
    this.myObservable.subscribe((val) =>{ console.log(val)})
   
  }
}
