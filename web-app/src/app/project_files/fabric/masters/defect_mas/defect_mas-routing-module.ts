import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddDefectMasComponent } from './add/add.component';
import { ListDefectMasComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddDefectMasComponent,
  },
  {
    path: "list", component: ListDefectMasComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DefectMasRoutingModule { }
