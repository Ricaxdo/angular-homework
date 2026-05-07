import { Component } from '@angular/core';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { ContentLayout } from './layouts/content-layout/content-layout';
import { NotFoundPage } from './pages/not-found-page/not-found-page';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AuthLayout, ContentLayout, NotFoundPage],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
