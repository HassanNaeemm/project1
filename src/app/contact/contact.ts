import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact',
  imports: [CommonModule,FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {

  username:any;
  useremail:any;
  userpassword:any;
  submit()
  { 
    if(this.useremail == null || this.username == null || this.userpassword == null)
    {
      alert("Please fill out the form")
    }
    else
    {
      alert("Form submitted")
    }
  }
}
