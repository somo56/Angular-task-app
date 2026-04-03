import { Routes } from '@angular/router';
import { Dashboard } from './component/dashboard/dashboard';
import { UserloginSignup } from './component/userlogin-signup/userlogin-signup';

export const routes: Routes = [
 { path: '', component: UserloginSignup },
  { path: 'dashboard', component: Dashboard }
];
