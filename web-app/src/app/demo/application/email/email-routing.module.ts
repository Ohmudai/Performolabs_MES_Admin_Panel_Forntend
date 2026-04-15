// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'mail-inbox',
        loadComponent: () => import('./mail-inbox/mail-inbox.component').then((c) => c.MailInboxComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'mail-read',
        loadComponent: () => import('./mail-read/mail-read.component').then((c) => c.MailReadComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'mail-compose',
        loadComponent: () => import('./mail-compose/mail-compose.component').then((c) => c.MailComposeComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EmailRoutingModule {}
