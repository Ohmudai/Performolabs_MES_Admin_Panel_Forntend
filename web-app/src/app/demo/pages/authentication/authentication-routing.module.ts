// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'register',
        loadComponent: () => import('./auth-signup/auth-signup.component').then((c) => c.AuthSignupComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'register2',
        loadComponent: () => import('./auth-signup-v2/auth-signup-v2.component').then((c) => c.AuthSignupV2Component),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'login',
        loadComponent: () => import('./auth-signin/auth-signin.component').then((c) => c.AuthSigninComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'login2',
        loadComponent: () => import('./auth-signin-v2/auth-signin-v2.component').then((c) => c.AuthSigninV2Component),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'reset-password',
        loadComponent: () => import('./auth-reset-password/auth-reset-password.component').then((c) => c.AuthResetPasswordComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'reset-password-v2',
        loadComponent: () =>
          import('./auth-reset-password-v2/auth-reset-password-v2.component').then((c) => c.AuthResetPasswordV2Component),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'change-password',
        loadComponent: () => import('./auth-change-password/auth-change-password.component').then((c) => c.AuthChangePasswordComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'change-password-v2',
        loadComponent: () =>
          import('./auth-change-password-v2/auth-change-password-v2.component').then((c) => c.AuthChangePasswordV2Component),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'personal-information',
        loadComponent: () => import('./auth-personal-info/auth-personal-info.component').then((c) => c.AuthPersonalInfoComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'profile-settings',
        loadComponent: () => import('./auth-profile-settings/auth-profile-settings.component').then((c) => c.AuthProfileSettingsComponent),
        data: { roles: [Role.Admin, Role.User] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthenticationRoutingModule {}
