import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddCompanyComponent } from './add/add.component';
import { ListCompanyComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddCompanyComponent,
  },
  {
    path: "edit/:id", component: AddCompanyComponent,
  },
  {
    path: "list", component: ListCompanyComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CompanyRoutingModule { }
