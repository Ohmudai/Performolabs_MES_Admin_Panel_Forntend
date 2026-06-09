

import { Component, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from '../../../../form_components/text-box/text.component';
import { TextareaComponent } from '../../../../form_components/textarea-box/textarea.component';
import { CheckboxComponent } from '../../../../form_components/check-box/check.component';
import { NumberboxComponent } from '../../../../form_components/number-box/number.component';
import { SelectBoxComponent } from '../../../../form_components/select-box/select.component';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { icon_list } from '../../../../theme/layout/admin/navigation/icon';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
    selector: 'app-apidet_info',
    standalone: true,
    imports: [SharedModule],
    templateUrl: './add.component.html',
    styleUrls: ['./add.component.scss']
})
export class AddApiDetInfoComponent {

    private _unsubscribeAll: Subject<any>;

    SaveCliked: boolean = false;

    ApidetInfoFormData: any = {

    };

    httpstatusType: string = ''
    httpmsg: string = ''
    icon_list: any = [];
    edit_page: boolean = false;
    auth_det_display: string = ''

    constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef, private snackBar: MatSnackBar,) {

        this._unsubscribeAll = new Subject();

        this.icon_list = icon_list


        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            if (params.has('company_id') && params.has('connection_id')) {
                this.ApidetInfoFormData.company = params.get('company_id');
                this.ApidetInfoFormData.connection = params.get('connection_id');
                this.ApidetInfoFormData.cmpname = params.get('company_name');
                this.ApidetInfoFormData.conn_name = params.get('conn_name');
                this.ApidetInfoFormData.auth_type = params.get('auth_det');
                this.ApidetInfoFormData.api_name = params.get('api_name');
                this.ApidetInfoFormData.http_method = params.get('http_method');
                this.ApidetInfoFormData.base_url = params.get('base_url');
                this.ApidetInfoFormData.endpoint = params.get('endpoint');
                this.ApidetInfoFormData.api_id = params.get('api_id');
                this.ApidetInfoFormData.auth_det_display = this.getAuthTypeName(this.ApidetInfoFormData.auth_type);

                this.HttpService.getData('api/admin/ExecuteAPI/' + params.get('api_id') + '/',).subscribe((res: any) => {
                    console.log(res, 'res');
                    this.ApidetInfoFormData.status_code = res.status_code;
                    this.ApidetInfoFormData.sampleJson = JSON.stringify(res.response, null, 2);

                    if (this.ApidetInfoFormData.status_code == '200') {
                        this.httpstatusType = 'Api Intergration Is Succesfull';
                        this.httpmsg = 'Api Key is Succesfull';
                    } else {
                        this.httpstatusType = 'Third Party API Error';
                        this.httpmsg = 'Invalid API Key';
                    }
                    // console.log(this.ApidetInfoFormData.param_details, 'this.ApidetInfoFormData.param_details');

                    if (Array.isArray(res.response)) {
                        this.ApidetInfoFormData.response_type = 'ARRAY';
                    }
                    else if (typeof res.response === 'object') {
                        this.ApidetInfoFormData.response_type = 'OBJECT';
                    }
                    else {
                        this.ApidetInfoFormData.response_type = 'TEXT';
                    }

                    console.log(this.ApidetInfoFormData.response_type);

                    this.cd.detectChanges();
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

    copyJson(): void {

        const jsonText = typeof this.ApidetInfoFormData.sampleJson === 'string' ? this.ApidetInfoFormData.sampleJson : JSON.stringify(this.ApidetInfoFormData.sampleJson, null, 2);

        navigator.clipboard.writeText(jsonText);

        // Optional snackbar
        this.snackBar.open('JSON copied successfully', 'Close', { duration: 500 });
    }


    goToList() {
        this._router.navigate(['/admin/api_mgmt/api_config/list'], {
            queryParams: { company_id: this.ApidetInfoFormData.company, connection_id: this.ApidetInfoFormData.connection, cmp_name: this.ApidetInfoFormData.cmpname, conn_name: this.ApidetInfoFormData.conn_name, auth_type: this.ApidetInfoFormData.auth_type }
        });

    }

    statusOptions = [
        { name: 'GET', value: 'GET' },
        { name: 'POST', value: 'POST' }
    ];

    statusOptions2 = [
        { name: 'GET', value: 'GET' },
        { name: 'POST', value: 'POST' },
        { name: 'FORM DATA', value: 'FORM_DATA' }
    ];



    statusOptions3 = [
        { name: 'Enabled', value: '1' },
        { name: 'Disabled', value: '0' }
    ];

    ngOnInit() {
    }

    SaveData() {

        this.HttpService.postData('api/admin/SaveApiDetInfoJson/', this.ApidetInfoFormData.sampleJson).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

            if (response.type === 'success') {
                this._router.navigate(['/admin/api_mgmt/api_config/list'], {
                    queryParams: { company_id: this.ApidetInfoFormData.company, connection_id: this.ApidetInfoFormData.connection, cmpname: this.ApidetInfoFormData.cmpname, conn_name: this.ApidetInfoFormData.conn_name, auth_type: this.ApidetInfoFormData.auth_type }
                });
            }
        });
    }


}
