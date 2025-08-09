import { Routes } from '@angular/router';
import { CreatePost } from './features/post/pages/create-post/create-post';
import { Dashboard } from './features/dashboard/pages/dashboard/dashboard';
import { EditPost } from './features/post/pages/edit-post/edit-post';
import { Register } from './features/user/pages/register/register';
import { Login } from './features/user/pages/login/login';
import { Logout } from './features/user/pages/logout/logout';
import { Home } from './features/home/pages/home/home';
import { ViewPost } from './features/post/pages/view-post/view-post';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'create-post',
    component: CreatePost,
  },
  {
    path: 'dashboard',
    component: Dashboard,
  },
  {
    path: 'edit-post/:slug',
    component: EditPost,
  },
  {
    path: 'register',
    component: Register,
  },
  {
    path: 'login',
    component: Login,
  },
  {
    path: 'logout',
    component: Logout,
  },
  {
    path: 'view-post/:slug',
    component: ViewPost,
  },
];
