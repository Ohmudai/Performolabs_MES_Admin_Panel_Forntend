import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { List } from './list/list';
import { Add } from './add/add';
import { ConfigMenuComponent } from './menu_config/menu_config.component';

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
  },
  {
    path: 'menu_config',
    component: ConfigMenuComponent
  }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RoleManagementRoutingModule { }
