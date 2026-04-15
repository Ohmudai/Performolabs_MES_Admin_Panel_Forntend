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
        path: 'alert',
        loadComponent: () => import('./basic-alert/basic-alert.component').then((c) => c.BasicAlertComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'button',
        loadComponent: () => import('./basic-button/basic-button.component').then((c) => c.BasicButtonComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'badges',
        loadComponent: () => import('./basic-badge/basic-badge.component').then((c) => c.BasicBadgeComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'breadcrumb',
        loadComponent: () => import('./basic-breadcrumb/basic-breadcrumb.component').then((c) => c.BasicBreadcrumbComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'cards',
        loadComponent: () => import('./basic-cards/basic-cards.component').then((c) => c.BasicCardsComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'placeholder',
        loadComponent: () => import('./placeholder/placeholder.component').then((c) => c.PlaceholderComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'collapse',
        loadComponent: () => import('./basic-collapse/basic-collapse.component').then((c) => c.BasicCollapseComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'carousel',
        loadComponent: () => import('./basic-carousel/basic-carousel.component').then((c) => c.BasicCarouselComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'dropdowns',
        loadComponent: () => import('./basic-dropdowns/basic-dropdowns.component').then((c) => c.BasicDropdownsComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'offcanvas',
        loadComponent: () => import('./basic-offcanvas/basic-offcanvas.component').then((c) => c.BasicOffcanvasComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'progress',
        loadComponent: () => import('./basic-progress/basic-progress.component').then((c) => c.BasicProgressComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'list-group',
        loadComponent: () => import('./basic-list-group/basic-list-group.component').then((c) => c.BasicListGroupComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'modal',
        loadComponent: () => import('./basic-modal/basic-modal.component').then((c) => c.BasicModalComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'spinner',
        loadComponent: () => import('./basic-spinner/basic-spinner.component').then((c) => c.BasicSpinnerComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'tabs-pills',
        loadComponent: () => import('./basic-tabs-pills/basic-tabs-pills.component').then((c) => c.BasicTabsPillsComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'typography',
        loadComponent: () => import('./basic-typography/basic-typography.component').then((c) => c.BasicTypographyComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'toasts',
        loadComponent: () => import('./toasts/toasts.component').then((c) => c.ToastsComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'other',
        loadComponent: () => import('./basic-other/basic-other.component').then((c) => c.BasicOtherComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UiBasicRoutingModule {}
