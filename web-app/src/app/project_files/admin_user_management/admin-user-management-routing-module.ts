import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { List } from './list/list';
import {Add} from './add/add';
const routes: Routes = [
  {
    path: 'list',
    component: List
  },
  {
    path:'add',
    component:Add
  },
   {
    path:'edit/:id',
    component:Add
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminUserManagementRoutingModule { }
