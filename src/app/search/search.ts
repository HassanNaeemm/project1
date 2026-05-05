import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  imports: [CommonModule,FormsModule],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  userinput:any;
  mobile:boolean = false;
  laptop:boolean = false;
  desktop:boolean = false;
  search()
  {
    if(this.userinput == "mobile" || this.userinput == "MOBILE")
    {
      this.mobile = true
      this.laptop = false
      this.desktop = false
    }
  }
}
