import { Component,OnInit } from '@angular/core';
import { List } from "../list/list";
import { Sample } from '../sample';
import { CommonModule, NgFor } from '@angular/common';


@Component({
  selector: 'app-home',
  imports: [List,CommonModule,NgFor],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit  {
 myarr:any[] = []

  constructor(private sam:Sample)
  {
     
  }
   ngOnInit(): void {
  this.sam.abc().then(data => {
     this.myarr = data
    })
 }
}
