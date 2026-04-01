import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { ListFabricGrnComponent } from './list/list.component';
import { AddFabricGrnComponent } from './add/add.component';
import { BarcodeComponent } from './barcode_gen/barcode_gen.component';

const routes: Routes = [
  {
    path: "list", component: ListFabricGrnComponent,
  },
  {
    path: "", component: AddFabricGrnComponent,
  },
  {
    path: "bar", component: BarcodeComponent,
  }

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FabricGrnRoutingModule { }
