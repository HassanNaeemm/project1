import { Routes } from '@angular/router';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { Home } from './home/home';
import { Gallery } from './gallery/gallery';
import { List } from './list/list';
import { Search } from './search/search';
import { authGuard } from './auth-guard';
import { Login } from './login/login';
import { Material } from './material/material';
import { Api } from './api/api';

export const routes: Routes = [
    {path:"",component:Home},
    {path:"material",component:Material},

    {path:"about",loadComponent: () => import('./about/about')
      .then(m => m.About)},
      
    {path:"contact",component:Contact},
    {path:"gallery",component:Gallery},
    {path:"list",component:List,canActivate:[authGuard]},
    {path:"search",component:Search,canActivate:[authGuard]},
    {path:"login",component:Login},
    {path:"api",component:Api}
];
