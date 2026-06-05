import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddApiDetailsComponent } from './add/add.component';
import { ListApiDetailsComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddApiDetailsComponent,
  },
  {
    path: "list", component: ListApiDetailsComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApiDetRoutingModule { }
