import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'trans',
    loadChildren: () => import('./transaction/transaction-module').then(m => m.FabricTransactionModule)
  },
  {
    path: 'masters',
    loadChildren: () => import('./masters/masters-module').then(m => m.MastersModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)], 
  exports: [RouterModule]
})
export class FabricRoutingModule { }
