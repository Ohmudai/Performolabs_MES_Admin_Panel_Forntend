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
        path: 'bt-basic',
        loadComponent: () => import('./tbl-basic/tbl-basic.component').then((c) => c.TblBasicComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'bt-border',
        loadComponent: () => import('./tbl-border/tbl-border.component').then((c) => c.TblBorderComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'bt-sizing',
        loadComponent: () => import('./tbl-sizing/tbl-sizing.component').then((c) => c.TblSizingComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'bt-styling',
        loadComponent: () => import('./tbl-styling/tbl-styling.component').then((c) => c.TblStylingComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class TblBootstrapRoutingModule {}
