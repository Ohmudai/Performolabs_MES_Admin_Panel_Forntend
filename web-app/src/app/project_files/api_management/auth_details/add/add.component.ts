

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
    imports: [SharedModule, TextboxComponent, SelectBoxComponent, TextareaComponent, CheckboxComponent],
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
            console.log(params,'params');
            if (params.has('company_id') && params.has('connection_id') && params.has('auth_det') && !params.has('id')) {
                this.AuthDetFormData.company_id = params.get('company_id');
                this.AuthDetFormData.connection_id = params.get('connection_id');
                this.AuthDetFormData.auth_det = params.get('auth_det');
                this.AuthDetFormData.conn_name = params.get('conn_name');
                this.AuthDetFormData.cmp_name = params.get('cmpname');
                console.log(this.AuthDetFormData);

                this.AuthDetFormData.auth_det_display = this.getAuthTypeName(this.AuthDetFormData.auth_det);
            }
            else if (params.has('id')) {
                console.log(this.AuthDetFormData, 'this.AuthDetFormData.cmpname')
                this.HttpService.getData('api/admin/getAuthDet/' + params.get('id') + '/',).subscribe((response: any) => {
                    this.AuthDetFormData = response.data;
                    this.AuthDetFormData.auth_det = this.AuthDetFormData.auth_type;


                    this.AuthDetFormData.connection_id = params.get('id');
                    this.AuthDetFormData.company_id = params.get('company_id');
                    this.AuthDetFormData.conn_name = params.get('conn_name');
                    this.AuthDetFormData.cmp_name = params.get('cmpname');
                    console.log(this.AuthDetFormData, 'this.AuthDetFormData');
                    this.cd.detectChanges();

                    this.AuthDetFormData.auth_det_display = this.getAuthTypeName(this.AuthDetFormData.auth_det);
                });
            }
        });

    }

    getAuthTypeName(authType: string): string {

        switch (authType) {
            case 'api_key':
                return 'API Key';

            case 'bearer_token':
                return 'Bearer Token';

            case 'jwt_bearer':
                return 'JWT Bearer';

            case 'basic_auth':
                return 'Basic Auth';

            case 'no_auth':
                return 'No Auth';

            default:
                return authType;
        }
    }

    goToList() {
        this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {
            queryParams: { company_id: this.AuthDetFormData.company_id, connection_id: this.AuthDetFormData.connection_id, cmp_name: this.AuthDetFormData.cmp_name, auth_det: this.AuthDetFormData.auth_det, conn_name: this.AuthDetFormData.conn_name }
        });

    }

    statusOptions = [
        { name: 'Header', value: 'header' },
        { name: 'Query Params', value: 'query_params' }
    ];

    AlgorithmOptions = [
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

        this.HttpService.postData('api/admin/SaveConnectionAuthDetails/', this.AuthDetFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

            if (response.type === 'success') {
                this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {

                     queryParams: { company_id: this.AuthDetFormData.company_id, connection_id: this.AuthDetFormData.connection_id, cmp_name: this.AuthDetFormData.cmp_name, auth_det: this.AuthDetFormData.auth_det, conn_name: this.AuthDetFormData.conn_name }
                });
            } else {
                this.SaveCliked = false
            }
        });
    }


}
