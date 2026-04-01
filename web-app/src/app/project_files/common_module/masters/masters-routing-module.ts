import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'company',
    loadChildren: () => import('./company/company-module').then(m => m.CompanyModule)
  },
  {
    path: 'color',
    loadChildren: () => import('./color/color-module').then(m => m.ColorModule)
  },
  {
    path: 'size',
    loadChildren: () => import('./size/size-module').then(m => m.SizeMasModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MastersRoutingModule { }
