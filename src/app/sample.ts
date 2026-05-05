import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Sample {
  
  constructor()
  {

  }

  abc()
  {
   return fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(data =>{
      console.log(data)
      return data
      
    })
  }
}
