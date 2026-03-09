import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { Form } from './pages/form/form';
import { Details } from './pages/details/details';

export const routes: Routes = [
    {path: '' , component: Home},
    {path: 'list', component: List},
    {path: 'form', component: Form},
    {path: 'edit/:id', component:Form},
    {path: 'detail/:id', component:Details},
    {path: '**', component: Home}
];
