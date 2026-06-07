import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
    {
        path: 'company_auth',
        loadChildren: () => import('./company_auth/company_auth-module').then(m => m.CompanyAuthModule)
    },
    {
        path: 'connection_auth',
        loadChildren: () => import('./connection_auth/connection_auth-module').then(m => m.ConnectionAuthModule)
    },
    {
        path: 'auth_details',
        loadChildren: () => import('./auth_details/auth_details-module').then(m => m.AuthDetModule)
    },
    {
        path: 'api_config',
        loadChildren: () => import('./api_details/api_details-routing-module').then(m => m.ApiDetRoutingModule)
    },
    {
        path: 'param_config',
        loadChildren: () => import('./api_param_details/api_param_details-module').then(m => m.ApiParamDetModule)
    },

];

@NgModule({
    imports: [RouterModule.forChild(routes)],
    exports: [RouterModule]
})
export class ApiMgmtRoutingModule { }
