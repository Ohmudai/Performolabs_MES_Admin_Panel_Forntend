import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddApiParamDetailsComponent } from './add/add.component';

const routes: Routes = [
  {
    path: "", component: AddApiParamDetailsComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ApiParamDetRoutingModule { }
