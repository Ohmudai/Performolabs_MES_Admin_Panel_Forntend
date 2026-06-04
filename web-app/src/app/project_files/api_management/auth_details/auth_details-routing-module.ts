import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddAuthDetailsComponent } from './add/add.component';
import { ListAuthDetailsComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddAuthDetailsComponent,
  },
  {
    path: "list", component: ListAuthDetailsComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuthDetRoutingModule { }
