// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'basic',
        loadComponent: () => import('./basic-elements/basic-elements.component').then((c) => c.BasicElementsComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'advance',
        loadComponent: () => import('./form-advance/form-advance.component').then((c) => c.FormAdvanceComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'validation',
        loadComponent: () => import('./form-validation/form-validation.component').then((c) => c.FormValidationComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'masking',
        loadComponent: () => import('./form-masking/form-masking.component').then((c) => c.FormMaskingComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'picker',
        loadComponent: () => import('./form-picker/form-picker.component').then((c) => c.FormPickerComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'select',
        loadComponent: () => import('./form-select/form-select.component').then((c) => c.FormSelectComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class FormsRoutingModule {}
