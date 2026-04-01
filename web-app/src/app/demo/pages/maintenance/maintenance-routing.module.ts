// Angular Import
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'offline-ui',
        loadComponent: () => import('./offline-ui/offline-ui.component').then((c) => c.OfflineUiComponent)
      },
      {
        path: 'coming-soon',
        loadComponent: () => import('./coming-soon/coming-soon.component').then((c) => c.ComingSoonComponent)
      },
      {
        path: 'error',
        loadComponent: () => import('./error404-page/error404-page.component').then((c) => c.Error404PageComponent)
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MaintenanceRoutingModule {}
