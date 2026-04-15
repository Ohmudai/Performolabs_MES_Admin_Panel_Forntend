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
        path: 'sweetAlert',
        loadComponent: () => import('./sweet-alert/sweet-alert.component').then((c) => c.SweetAlertComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'datepicker',
        loadChildren: () => import('./datepicker/datepicker.module').then((m) => m.DatepickerModule),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'lightbox',
        loadComponent: () => import('./adv-lightbox/adv-lightbox.component').then((c) => c.AdvLightboxComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'modal',
        loadComponent: () => import('./adv-modal/adv-modal.component').then((c) => c.AdvModalComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'notification',
        loadChildren: () => import('./adv-notification/adv-notification.module').then((m) => m.AdvNotificationModule),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'rangeSlider',
        loadComponent: () => import('./adv-range-slider/adv-range-slider.component').then((c) => c.AdvRangeSliderComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'treeView',
        loadComponent: () => import('./adv-tree-view/adv-tree-view.component').then((c) => c.TreeViewComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UiAdvanceRoutingModule {}
