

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
@Component({
    selector: 'app-api_details',
    standalone: true,
    imports: [SharedModule, TextboxComponent, SelectBoxComponent],
    templateUrl: './add.component.html',
    styleUrls: ['./add.component.scss']
})
export class AddApiDetailsComponent {

    private _unsubscribeAll: Subject<any>;

    SaveCliked: boolean = false;

    AuthDetFormData: any = {
        s_no: '1',
        add_to: 'header',
        add_to_jwt: 'header',
    };

    icon_list: any = [];
    edit_page: boolean = false;

    constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef) {

        this._unsubscribeAll = new Subject();

        this.icon_list = icon_list

        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            if (params.has('company_id') && params.has('connection_id')) {
                this.AuthDetFormData.company = params.get('company_id');
                this.AuthDetFormData.connection = params.get('connection_id');
                this.AuthDetFormData.cmpname = params.get('cmpname');
                this.AuthDetFormData.conn_name = params.get('conn_name');
                this.AuthDetFormData.auth_type = params.get('auth_det');
            }
            else if (params.has('id')) {
                this.AuthDetFormData.fab_po_id = params.get('id');
                this.HttpService.getData('api/admin/get_api/' + params.get('id') + '/',).subscribe((response: any) => {
                    this.AuthDetFormData = response.data;
                    this.cd.detectChanges();
                });
            } 
        });

    }



    goToList() {
        this._router.navigate(['/admin/api_mgmt/api_config/list'], {
            queryParams: { company_id: this.AuthDetFormData.company, connection_id: this.AuthDetFormData.connection, cmp_name: this.AuthDetFormData.cmpname, conn_name: this.AuthDetFormData.conn_name, auth_type: this.AuthDetFormData.auth_type }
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

    save() {

        this.HttpService.postData('api/admin/save_api/', this.AuthDetFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

            if (response.type === 'success') {
                this._router.navigate(['/admin/api_mgmt/api_config/list'], {
                    queryParams: { company_id: this.AuthDetFormData.company, connection_id: this.AuthDetFormData.connection, cmpname: this.AuthDetFormData.cmpname, conn_name: this.AuthDetFormData.conn_name, auth_type: this.AuthDetFormData.auth_type }
                });
            }
        });
    }


}
