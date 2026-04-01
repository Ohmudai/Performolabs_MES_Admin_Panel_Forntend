import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddSizeComponent } from './add/add.component';
import { ListSizeComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddSizeComponent,
  },
  {
    path: "list", component: ListSizeComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SizeRoutingModule { }
