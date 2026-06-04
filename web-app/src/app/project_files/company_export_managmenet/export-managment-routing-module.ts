import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CompanyExportComponent } from './export/company-export';

const routes: Routes = [
  {
    path: 'company-export',
    component: CompanyExportComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ExportManagementRoutingModule {}
