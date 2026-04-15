// Angular Import
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

//type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'static',
        loadComponent: () => import('./theme-static/theme-static.component').then((c) => c.ThemeStaticComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'fixed',
        loadComponent: () => import('./theme-fixed/theme-fixed.component').then((c) => c.ThemeFixedComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'nav-fixed',
        loadComponent: () => import('./theme-nav-fixed/theme-nav-fixed.component').then((c) => c.ThemeNavFixedComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'collapse-menu',
        loadComponent: () => import('./theme-collapse-menu/theme-collapse-menu.component').then((c) => c.ThemeCollapseMenuComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'vertical-rtl',
        loadComponent: () => import('./theme-rtl-v/theme-rtl-v.component').then((c) => c.ThemeRtlVComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'horizontal',
        loadComponent: () => import('./theme-horizontal/theme-horizontal.component').then((c) => c.ThemeHorizontalComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'horizontal-l2',
        loadComponent: () => import('./theme-horizontal-l2/theme-horizontal-l2.component').then((c) => c.ThemeHorizontalL2Component),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'box',
        loadComponent: () => import('./theme-box/theme-box.component').then((c) => c.ThemeBoxComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'light',
        loadComponent: () => import('./theme-light/theme-light.component').then((c) => c.ThemeLightComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      },
      {
        path: 'dark',
        loadComponent: () => import('./theme-dark/theme-dark.component').then((c) => c.ThemeDarkComponent),
        data: { roles: [Role.Admin, Role.SuperAdmin] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LayoutRoutingModule {}
