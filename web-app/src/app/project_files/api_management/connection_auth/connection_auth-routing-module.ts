import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddConnectionAuthComponent } from './add/add.component';
import { ListConnectionAuthComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddConnectionAuthComponent,
  },
  {
    path: "list", component: ListConnectionAuthComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConnectionAuthRoutingModule { }
