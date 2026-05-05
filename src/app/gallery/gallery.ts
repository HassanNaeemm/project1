import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-gallery',
  imports: [NgIf],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  abc: string = 'Gallery ';
  check: boolean = false;
  mobile: boolean = false;
  laptop: boolean = false;
  update() {
    this.abc = 'Updated';
    this.check = true;
  }
  mobileshow() {
    if (this.mobile == true) {
      this.mobile = false;
    } else {
      this.mobile = true;
    }
    // this.laptop = false;
  }
  laptopshow() {
    this.mobile = false;
    this.laptop = true;
  }
}
