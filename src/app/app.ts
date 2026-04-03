import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Dashboard } from './component/dashboard/dashboard';
import { UserloginSignup } from './component/userlogin-signup/userlogin-signup';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Dashboard, UserloginSignup],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'TaskManagement';
}
