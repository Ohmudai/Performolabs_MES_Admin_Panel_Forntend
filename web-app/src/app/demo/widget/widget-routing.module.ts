// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'statistic',
        loadComponent: () => import('./widget-statistic/widget-statistic.component').then((c) => c.WidgetStatisticComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'data',
        loadComponent: () => import('./widget-data/widget-data.component').then((c) => c.WidgetDataComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'chart',
        loadComponent: () => import('./widget-chart/widget-chart.component').then((c) => c.WidgetChartComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class WidgetRoutingModule {}
