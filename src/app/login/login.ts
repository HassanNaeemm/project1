import { Component } from '@angular/core';
import { AuthService } from '../auth-service';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  constructor(private as: AuthService)
  {

  }
  changetoken()
  {
   this.as.token = true;
   localStorage.setItem('token','true')
   console.log(this.as.token)
  }
}
