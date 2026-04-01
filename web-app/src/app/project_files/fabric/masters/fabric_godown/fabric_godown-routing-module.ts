import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddFabricGodownComponent } from './add/add.component';
import { ListFabricGodownComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddFabricGodownComponent,
  },
  {
    path: "list", component: ListFabricGodownComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FabricGodownRoutingModule { }
