import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

//type
import { Role } from 'src/app/theme/shared/_helpers/role';

const routes: Routes = [
  {
    path: '',
    children: [
      {
        path: 'payment',
        loadComponent: () => import('./setting-payment/setting-payment.component').then((c) => c.SettingPaymentComponent),
        data: { role: [Role.Admin, Role.User] }
      },
      {
        path: 'price',
        loadComponent: () => import('./setting-pricing/setting-pricing.component').then((c) => c.SettingPricingComponent),
        data: { role: [Role.Admin, Role.User] }
      },
      {
        path: 'notification',
        loadComponent: () => import('./setting-notification/setting-notification.component').then((c) => c.SettingNotificationComponent),
        data: { role: [Role.Admin, Role.User] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SettingRoutingModule {}
