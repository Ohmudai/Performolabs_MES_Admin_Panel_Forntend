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
        path: 'apex',
        loadComponent: () => import('./crt-apex/crt-apex.component').then((m) => m.ApexChartComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'chart-js',
        loadComponent: () => import('./crt-chart-js/crt-chart-js.component').then((c) => c.CrtChartJsComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'peity',
        loadComponent: () => import('./crt-peity/crt-peity.component').then((c) => c.CrtPeityComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CoreChartRoutingModule {}
