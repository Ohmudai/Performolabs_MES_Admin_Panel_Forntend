// Angular Import
import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

// project import
import { AdminComponent } from './theme/layout/admin/admin.component';
import { GuestComponent } from './theme/layout/guest/guest.component';
import { AuthGuardChild } from './theme/shared/_helpers/auth.guard';
import { Role } from './theme/shared/_helpers/role';
import { AuthSetPassword } from './demo/pages/authentication/auth-set-password/auth-set-password';
const routes: Routes = [
  {
    path: '',
    component: GuestComponent,
    children: [
      { path: '', redirectTo: '', pathMatch: 'full' },
      // {
      //   path: '',
      //   loadComponent: () => import('./demo/pages/landing/landing.component').then((c) => c.LandingComponent)
      // },
      {
        path: '',
        loadComponent: () =>
          import('./demo/pages/authentication/auth-signin-v2/auth-signin-v2.component').then((c) => c.AuthSigninV2Component)
      },
      {
        path: 'login',
        loadComponent: () =>
          import('./demo/pages/authentication/auth-signin-v2/auth-signin-v2.component').then((c) => c.AuthSigninV2Component)
      },
      {
        path: 'register',
        loadComponent: () =>
          import('./demo/pages/authentication/auth-signup-v2/auth-signup-v2.component').then((c) => c.AuthSignupV2Component)
      },
      {
        path: 'reset-password',
        loadComponent: () =>
          import('./demo/pages/authentication/auth-reset-password-v2/auth-reset-password-v2.component').then(
            (c) => c.AuthResetPasswordV2Component
          )
      },
      { path: 'set-password', component: AuthSetPassword },
      {
        path: 'maintenance',
        loadChildren: () => import('./demo/pages/maintenance/maintenance.module').then((m) => m.MaintenanceModule)
      },
      {
        path: 'landing',
        loadComponent: () => import('./demo/pages/landing/landing.component').then((c) => c.LandingComponent)
      },
      {
        path: 'auth',
        canActivateChild: [AuthGuardChild],
        loadChildren: () => import('./demo/pages/authentication/authentication.module').then((m) => m.AuthenticationModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'unauthorized',
        loadComponent: () =>
          import('./demo/pages/maintenance/un-authorized-page/un-authorized-page.component').then((c) => c.UnAuthorizedPageComponent)
      }
    ]
  },
  {
    path: '',
    component: AdminComponent,
    canActivateChild: [AuthGuardChild],
    children: [
      {
        path: 'com_md',
        loadChildren: () => import('./project_files/common_module/common_module-module').then((m) => m.CommonModuleModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'fabric',
        loadChildren: () => import('./project_files/fabric/fabric-module').then((m) => m.FabricModule),
        data: { roles: [Role.Admin, Role.User] }
      },

      {
        path: 'dashboard',
        loadChildren: () => import('./demo/dashboard/dashboard.module').then((m) => m.DashboardModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'layout',
        loadChildren: () => import('./demo/pages/layout/layout.module').then((m) => m.LayoutModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'widget',
        loadChildren: () => import('./demo/widget/widget.module').then((m) => m.WidgetModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'users',
        loadChildren: () => import('./demo/users/users.module').then((m) => m.UsersModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'sample_form',
        loadChildren: () => import('./project_files/sample_form/sample_form.module').then((m) => m.SampleFormModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'online-course',
        loadChildren: () => import('./demo/admin-panel/online-courses/online-courses.module').then((m) => m.OnlineCoursesModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'membership',
        loadChildren: () => import('./demo/admin-panel/membership/membership.module').then((m) => m.MembershipModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'helpdesk',
        loadChildren: () => import('./demo/admin-panel/helpdesk/helpdesk.module').then((m) => m.HelpdeskModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'invoice',
        loadChildren: () => import('./demo/admin-panel/invoice/invoice.module').then((m) => m.InvoiceModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'basic',
        loadChildren: () => import('./demo/ui-elements/ui-basic/ui-basic.module').then((m) => m.UiBasicModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'advance',
        loadChildren: () => import('./demo/ui-elements/ui-advance/ui-advance.module').then((m) => m.UiAdvanceModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'forms',
        loadChildren: () => import('./demo/forms/forms.module').then((m) => m.FormsModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'tbl-bootstrap',
        loadChildren: () => import('./demo/table/tbl-bootstrap/tbl-bootstrap.module').then((m) => m.TblBootstrapModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'ag-grid-table',
        loadChildren: () => import('./demo/table/ag-grid-table/ag-grid-table-module').then((m) => m.AgGridTableModule),
        data: {
          roles: [Role.Admin, Role.User]
        }
      },
      {
        path: 'charts',
        loadChildren: () => import('./demo/chart-maps/core-chart/core-chart.module').then((m) => m.CoreChartModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'maps',
        loadChildren: () => import('./demo/chart-maps/core-maps/core-maps.module').then((m) => m.CoreMapsModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'email',
        loadChildren: () => import('./demo/application/email/email.module').then((m) => m.EmailModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'task',
        loadChildren: () => import('./demo/application/task/task.module').then((m) => m.TaskModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'todo',
        loadChildren: () => import('./demo/application/todo/todo.module').then((m) => m.TodoModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'gallery',
        loadChildren: () => import('./demo/application/gallery/gallery.module').then((m) => m.GalleryModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'editor',
        loadChildren: () => import('./demo/extension/editor/editor.module').then((m) => m.EditorModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'invoice',
        loadChildren: () => import('./demo/extension/invoice/invoice.module').then((m) => m.InvoiceModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'full-calendar',
        loadChildren: () =>
          import('./demo/extension/full-event-calendar/full-event-calendar.module').then((m) => m.FullEventCalendarModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'file-upload',
        loadChildren: () => import('./demo/extension/file-upload/file-upload.module').then((m) => m.FileUploadModule),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'sample-page',
        loadComponent: () => import('./demo/other/sample-page/sample-page.component').then((c) => c.SamplePageComponent),
        data: { roles: [Role.Admin, Role.User] }
      },
      {
        path: 'masters',
        loadChildren: () => import('./project_files/fabric/masters/masters-module').then((m) => m.MastersModule),
        data: { roles: [Role.Admin, Role.User] }
      }
    ]
  },

  {
    path: '**',
    loadComponent: () => import('./demo/pages/maintenance/error404-page/error404-page.component').then((c) => c.Error404PageComponent)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
