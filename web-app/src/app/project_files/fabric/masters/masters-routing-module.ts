import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: 'company',
    loadChildren: () => import('./company/company-module').then(m => m.CompanyModule)
  },
  {
    path: 'fabric_godown',
    loadChildren: () => import('./fabric_godown/fabric_godown-module').then(m => m.FabricGodownModule)
  },
  {
    path: 'defect_category',
    loadChildren: () => import('./defect_category/defect_category-module').then(m => m.DefectCategoryModule)
  },
  {
    path: 'defect_mas',
    loadChildren: () => import('./defect_mas/defect_mas-module').then(m => m.DefectMasModule)
  },
];
 
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MastersRoutingModule { }
