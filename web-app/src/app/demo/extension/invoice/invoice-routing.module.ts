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
        path: 'basic',
        loadComponent: () => import('./invoice-basic/invoice-basic.component').then((c) => c.InvoiceBasicComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'summary',
        loadComponent: () => import('./invoice-summary/invoice-summary.component').then((c) => c.InvoiceSummaryComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'list',
        loadComponent: () => import('./invoice-list/invoice-list.component').then((c) => c.InvoiceListComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InvoiceRoutingModule {}
