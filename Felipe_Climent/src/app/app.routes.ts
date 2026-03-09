import { Routes } from '@angular/router';
import { List } from './pages/list/list';
import { Form } from './pages/form/form';
import { Details } from './pages/details/details';

export const routes: Routes = [
    {path:'',component:List},
    {path:'list',component:List},
    {path:'form',component:Form},
    {path:'details/:id',component:Details},
    {path:'edit/:id',component:Form},
    {path:'**',component:List},
];
