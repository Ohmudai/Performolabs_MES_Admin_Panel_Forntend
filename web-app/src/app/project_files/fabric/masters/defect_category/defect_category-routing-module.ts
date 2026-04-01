import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AddDefectCategoryComponent } from './add/add.component';
import { ListDefectCategoryComponent } from './list/list.component';

const routes: Routes = [
  {
    path: "", component: AddDefectCategoryComponent,
  },
  {
    path: "list", component: ListDefectCategoryComponent,
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DefectCategoryRoutingModule { }
