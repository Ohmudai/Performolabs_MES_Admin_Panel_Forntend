// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// project import
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'profile',
        loadComponent: () => import('./user-profile/user-profile.component').then((c) => c.UserProfileComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'card',
        loadComponent: () => import('./users-card/users-card.component').then((c) => c.UsersCardComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'list',
        loadComponent: () => import('./users-list/users-list.component').then((c) => c.UsersListComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UsersRoutingModule {}
