import { Routes } from '@angular/router';
import { List } from './pages/list/list';
import { Form } from './pages/form/form';
import { Home } from './pages/home/home';

export const routes: Routes = [
    {path: "", component: Home},
    {path: "list", component: List},
    {path: "form", component: Form},
    {path: "**", component: Home}

];
