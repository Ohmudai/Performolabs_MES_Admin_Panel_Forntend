

import { Component, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from '../../../../form_components/text-box/text.component';
import { SelectBoxComponent } from '../../../../form_components/select-box/select.component';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { icon_list } from '../../../../theme/layout/admin/navigation/icon';
@Component({
    selector: 'app-api_details',
    standalone: true,
    imports: [SharedModule, TextboxComponent, SelectBoxComponent, MatIconModule],
    templateUrl: './add.component.html',
    styleUrls: ['./add.component.scss']
})
export class AddApiParamDetailsComponent {

    private _unsubscribeAll: Subject<any>;

    SaveCliked: boolean = false;

    AuthDetFormData: any = {
        param_details: [{}]
    };

    icon_list: any = [];
    edit_page: boolean = false;

    constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef, private snackBar: MatSnackBar) {

        this._unsubscribeAll = new Subject();

        this.icon_list = icon_list

        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            if (params.has('api_id') && params.has('company_name') && params.has('conn_name') && params.has('api_name')) {
                this.AuthDetFormData.company_name = params.get('company_name');
                this.AuthDetFormData.conn_name = params.get('conn_name');
                this.AuthDetFormData.api_name = params.get('api_name');
                this.AuthDetFormData.api_id = params.get('api_id');
                this.HttpService.getData('api/admin/get_api_params/' + params.get('api_id') + '/',).subscribe((response: any) => {
                    this.AuthDetFormData.param_details = response.data;

                    if (this.AuthDetFormData.param_details.length === 0) {
                        this.AuthDetFormData.param_details.push({});
                    }
                    this.cd.detectChanges();
                });
            }
        });

    }

    goToList() {
        this._router.navigate(['/admin/api_mgmt/api_config/list'], {
            queryParams: { company_id: this.AuthDetFormData.company, connection_id: this.AuthDetFormData.connection, cmpname: this.AuthDetFormData.cmpname, conn_name: this.AuthDetFormData.conn_name, auth_type: this.AuthDetFormData.auth_type }
        });

    }

    statusOptions = [
        { name: 'QUERY', value: 'QUERY' },
        { name: 'BODY', value: 'BODY' },
        { name: 'FORM_DATA', value: 'FORM_DATA' },
    ];

    statusOptions2 = [
        { name: 'STRING', value: 'STRING' },
        { name: 'INTEGER', value: 'INTEGER' },
        { name: 'FLOAT', value: 'FLOAT' },
        { name: 'BOOLEAN', value: 'BOOLEAN' },
        { name: 'DATE', value: 'DATE' }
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


    addRow() {
      
        this.AuthDetFormData.param_details.push({
            s_no: this.AuthDetFormData.param_details.length + 1,
            name: '',
            auth_type: ''
        });
    }
    removeRow(index: number) {

        this.AuthDetFormData.param_details.splice(index, 1);

        // Re-number S No
        this.AuthDetFormData.param_details.forEach(
            (item: any, i: number) => {
                item.s_no = i + 1;
            }
        );
    }


}
