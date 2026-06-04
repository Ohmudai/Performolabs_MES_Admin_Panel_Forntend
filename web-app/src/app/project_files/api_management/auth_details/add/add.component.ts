

import { Component, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from '.././../../../form_components/text-box/text.component';
import { TextareaComponent } from '../../../../form_components/textarea-box/textarea.component';
import { CheckboxComponent } from '../../../../form_components/check-box/check.component';
import { NumberboxComponent } from '.././../../../form_components/number-box/number.component';
import { SelectBoxComponent } from '.././../../../form_components/select-box/select.component';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { icon_list } from './../../../../theme/layout/admin/navigation/icon';
@Component({
    selector: 'app-auth_details',
    standalone: true,
    imports: [SharedModule, TextboxComponent, SelectBoxComponent, NumberboxComponent,TextareaComponent,CheckboxComponent],
    templateUrl: './add.component.html',
    styleUrls: ['./add.component.scss']
})
export class AddAuthDetailsComponent {

    private _unsubscribeAll: Subject<any>;

    SaveCliked: boolean = false;

    AuthDetFormData: any = {
        s_no: '1',
        add_to: 'header',
        add_to_jwt: 'header',
    };

    icon_list: any = [];

    constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef) {

        this._unsubscribeAll = new Subject();

        this.icon_list = icon_list

        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            if (params.has('company_id') && params.has('connection_id') && params.has('auth_det')) {
                this.AuthDetFormData.company_id = params.get('company_id');
                this.AuthDetFormData.connection_id = params.get('connection_id');
                this.AuthDetFormData.auth_det = params.get('auth_det');
                this.AuthDetFormData.conn_name = params.get('conn_name');
                this.AuthDetFormData.cmpname = params.get('cmpname');
            }
            else if (params.has('id')) {
                this.AuthDetFormData.fab_po_id = params.get('id');
                this.HttpService.getData('api/admin/get_menu/' + params.get('id') + '/',).subscribe((response: any) => {
                    this.AuthDetFormData = response.data;
                    this.cd.detectChanges();
                });
            }
        });

    }



    goToList() {
        this._router.navigate(['/admin/menu_mgmt/auth_details/list'], {
            queryParams: { company_id: this.AuthDetFormData.company_id, connection_id: this.AuthDetFormData.connection_id }
        });

    }

    statusOptions = [
        { name: 'Header', value: 'header' },
        { name: 'Query Params', value: 'query_params' }
    ];

    secretOptions = [
        { name: 'HS256', value: 'HS256' },
        { name: 'HS384', value: 'HS384' },
        { name: 'HS512', value: 'HS512' },
        { name: 'RS256', value: 'RS256' },
        { name: 'RS384', value: 'RS384' },
        { name: 'RS512', value: 'RS512' },
        { name: 'PS256', value: 'PS256' },
        { name: 'PS384', value: 'PS384' },
        { name: 'PS512', value: 'PS512' },
        { name: 'ES256', value: 'ES256' },
        { name: 'ES384', value: 'ES384' },
        { name: 'ES512', value: 'ES512' },
    ];


    ngOnInit() {
    }

    save() {

        this.HttpService.postData('api/admin/save_menu/', this.AuthDetFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

            if (response.type === 'success') {
                this._router.navigate(['/admin/menu_mgmt/menu/list'], {
                    queryParams: { menu_group_id: this.AuthDetFormData.menu_group_id, menu_sub_group_id: this.AuthDetFormData.menu_sub_group_id }
                });
            }
        });
    }


}
