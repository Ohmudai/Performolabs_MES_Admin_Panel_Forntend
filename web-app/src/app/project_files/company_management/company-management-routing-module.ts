import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Add } from './add/add';
import { List } from './list/list';
const routes: Routes = [
  {
    path: 'add',
    component: Add
  },
  {
    path: 'edit/:id',
    component: Add
  },
  {
    path: 'list',
    component: List
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompanyManagementRoutingModule { }
