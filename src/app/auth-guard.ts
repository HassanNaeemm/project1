import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from './auth-service';
import { inject } from '@angular/core';
export const authGuard: CanActivateFn = (route, state) => {
  
  let ats = inject(AuthService)
  let router = inject(Router)
  var token = localStorage.getItem('token')

  if(token == 'true')
  {
  return true;
  }
  else
  {
    router.navigateByUrl('/login',{skipLocationChange:true});
    return false;
  }
};
