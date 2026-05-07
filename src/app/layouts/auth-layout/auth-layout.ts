import { Component } from '@angular/core';
import { LoginPage } from '../../pages/login-page/login-page';
import { RegisterPage } from '../../pages/register-page/register-page';

@Component({
  selector: 'app-auth-layout',
  standalone: true,
  imports: [LoginPage, RegisterPage],
  templateUrl: './auth-layout.html',
  styleUrl: './auth-layout.css',
})
export class AuthLayout {}
