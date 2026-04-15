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
        loadComponent: () => import('./basic-table/basic-table').then((c) => c.BasicTable),
        data: {
          roles: [Role.Admin, Role.SuperAdmin]
        }
      },
      {
        path: 'column-moving',
        loadComponent: () => import('./column-moving-table/column-moving-table').then((c) => c.ColumnMovingTable),
        data: {
          roles: [Role.Admin, Role.SuperAdmin]
        }
      },
      {
        path: 'row-pagination',
        loadComponent: () => import('./row-pagination/row-pagination').then((c) => c.RowPagination),
        data: {
          roles: [Role.Admin, Role.SuperAdmin]
        }
      },
      {
        path: 'highlight-change',
        loadComponent: () => import('./highlighting-change/highlighting-change').then((c) => c.HighlightingChange),
        data: {
          roles: [Role.Admin, Role.SuperAdmin]
        }
      },
      {
        path: 'column-filter',
        loadComponent: () => import('./column-filter/column-filter').then((c) => c.ColumnFilter),
        data: {
          roles: [Role.Admin, Role.SuperAdmin]
        }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AgGridTableRoutingModule {}
