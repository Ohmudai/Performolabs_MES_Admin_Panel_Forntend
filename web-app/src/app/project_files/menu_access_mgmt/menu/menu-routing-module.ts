import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddMenuComponent } from './add/add.component';
import { ListMenuComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddMenuComponent,
  },
  {
    path: "list", component: ListMenuComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuRoutingModule { }
