import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddApiDetInfoComponent } from './add/add.component';
import { ListApiDetInfoComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddApiDetInfoComponent,
  },
  {
    path: "list", component: ListApiDetInfoComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApiDetInfoRoutingModule { }
