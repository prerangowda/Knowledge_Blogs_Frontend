// src/app/app.config.ts
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, Route } from '@angular/router';
import { LoginComponent } from './pages/login/login';
import { AdminComponent } from './pages/admin/admin';
import { authGuard } from './guards/auth-guard';
import { tokenInterceptor } from './interceptors/token-interceptor';

const routes: Route[] = [
  { path: 'login', component: LoginComponent },
  { path: 'admin', component: AdminComponent, canActivate: [authGuard] },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

export const appConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withInterceptors([tokenInterceptor]))
  ]
};
