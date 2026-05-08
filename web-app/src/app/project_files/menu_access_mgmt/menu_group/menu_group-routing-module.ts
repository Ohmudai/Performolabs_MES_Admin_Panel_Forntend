import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddMenuGroupComponent } from './add/add.component';
import { ListMenuGroupComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddMenuGroupComponent,
  },
  {
    path: "list", component: ListMenuGroupComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuGroupRoutingModule { }
