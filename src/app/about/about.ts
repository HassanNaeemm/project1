import { Component } from '@angular/core';
import { Sample } from '../sample';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class About {

  constructor(private sample:Sample)
  {
    sample.abc()
  }
}
