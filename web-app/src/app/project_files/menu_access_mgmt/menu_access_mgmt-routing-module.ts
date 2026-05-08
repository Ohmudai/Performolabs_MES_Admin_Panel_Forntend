import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
   {
    path: 'menu_group',
    loadChildren: () => import('./menu_group/menu_group-module').then(m => m.MenuGroupModule)
  },
   {
    path: 'menu_sub_group',
    loadChildren: () => import('./menu_sub_group/menu_sub_group-module').then(m => m.MenuSubGroupModule)
  },
   {
    path: 'menu',
    loadChildren: () => import('./menu/menu-module').then(m => m.MenuModule)
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MenuAccessMgmtRoutingModule { }
