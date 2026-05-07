import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddMenuSubGroupComponent } from './add/add.component';
import { ListMenuSubGroupComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddMenuSubGroupComponent,
  },
  {
    path: "list", component: ListMenuSubGroupComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuSubGroupRoutingModule { }
