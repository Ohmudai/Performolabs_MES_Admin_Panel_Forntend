import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ListFabricPoComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "list", component: ListFabricPoComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FabricPoRoutingModule { }
