import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Router, Routes } from '@angular/router';

@Component({
  selector: 'app-userlogin-signup',
  imports: [FormsModule],
  templateUrl: './userlogin-signup.html',
  styleUrls: ['./userlogin-signup.css'],
})
export class UserloginSignup implements OnInit {
  signupUsers: any[] = [];
  signupObj: any = {
    userName: '',
    email: '',
    password: '',
  };
  loginObj: any = {
    UserName: '',
    password: '',
  };
  constructor(private router: Router) {}

  ngOnInit(): void {
    const localData = localStorage.getItem('signupUsers');
    if (localData != null) {
      this.signupUsers = JSON.parse(localData);
    }
  }
  onSignUp() {
    const userExists = this.signupUsers.find(
      (user) => user.userName === this.signupObj.userName
    );

    if (userExists) {
      alert('Username already exists!');
      return;
    }
    this.signupUsers.push(this.signupObj);
    localStorage.setItem('signupUsers', JSON.stringify(this.signupUsers));
    this.signupObj = {
      userName: '',
      email: '',
      password: '',
    };
    alert('Signup successful!');
  }
  onLogin(event: Event) {
    event.preventDefault();

    const isUserExist = this.signupUsers.find(
      (m) =>
        m.userName === this.loginObj.userName &&
        m.password === this.loginObj.password
    );
    if (isUserExist != undefined) {
      //alert('User Login Successfully');
      localStorage.setItem('currentUser', isUserExist.userName);
      this.router.navigate(['/dashboard']);
    } else {
      alert('Wrong crendentials');
    }
    this.loginObj = {
      userName: '',
      password: '',
    };
  }
}
