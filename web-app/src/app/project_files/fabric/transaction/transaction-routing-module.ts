import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'fab_po',
    loadChildren: () => import('./fabric_po/fabric_po-module').then(m => m.FabricPoModule)
  },
  {
    path: 'fab_grn',
    loadChildren: () => import('./fabric_grn/fabric_grn-module').then(m => m.FabricGrnModule
      
    )
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FabTransactionRoutingModule { }
