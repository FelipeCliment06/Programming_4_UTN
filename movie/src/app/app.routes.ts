import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { List } from './pages/list/list';
import { Form } from './pages/form/form';

export const routes: Routes = [
    {path: '', component: Home},
    {path: 'list', component: List},
    {path: 'form', component: Form},
    {path: '**', component: Home}

];
