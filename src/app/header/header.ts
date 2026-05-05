import { Component, OnInit } from '@angular/core';
import { RouterLink } from "@angular/router";
import { NgIf } from "@angular/common";
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-header',
  imports: [RouterLink, NgIf],
  templateUrl: './header.html',
  styleUrl: './header.css',
 animations: [
    trigger('openClose', [
      state('open', style({ height:'80px' })),
      state('closed', style({ height:'100px' })),
      transition('open <=> closed', [animate('200ms ease-in-out')])
    ])
  ]
})
export class Header implements OnInit {
   open:boolean = true;
   showbutton:boolean = false;
  constructor()
  {
    
  }
  ngOnInit(): void {
    var token = localStorage.getItem('token')
    if(token == 'true')
    {
      this.showbutton = true
    }
    else
    {
      this.showbutton = false;
      
    }
  }
  animatekaro()
  {
    this.open = false;
  }
}
