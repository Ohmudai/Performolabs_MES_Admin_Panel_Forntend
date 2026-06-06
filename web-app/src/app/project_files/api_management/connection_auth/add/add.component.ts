

import { Component, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from '.././../../../form_components/text-box/text.component';
import { NumberboxComponent } from '.././../../../form_components/number-box/number.component';
import { SelectBoxComponent } from '.././../../../form_components/select-box/select.component';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { icon_list } from './../../../../theme/layout/admin/navigation/icon';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar } from '@angular/material/snack-bar';
import { lastIndexOf } from 'lodash-es';


@Component({
    selector: 'app-connection_auth',
    standalone: true,
    imports: [SharedModule, TextboxComponent, SelectBoxComponent, NumberboxComponent,
        MatIconModule
    ],
    templateUrl: './add.component.html',
    styleUrls: ['./add.component.scss']
})
export class AddConnectionAuthComponent {

    private _unsubscribeAll: Subject<any>;

    SaveCliked: boolean = false;

    ConnectionAuthFormData: any = {
        authdetails: [
            {
                s_no: 1,
                name: '',
                auth_type: ''
            }
        ]
    };


    icon_list: any = [];

    constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef, private snackBar: MatSnackBar,) {

        this._unsubscribeAll = new Subject();

        this.icon_list = icon_list
        this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
            console.log(params, 'params');
            if (params.has('company_id') && params.has('cmp_name')) {
                this.ConnectionAuthFormData.company_id = params.get('company_id');
                this.ConnectionAuthFormData.cmp_name = params.get('cmp_name');
            }
            else if (params.has('id')) {
                this.ConnectionAuthFormData.fab_po_id = params.get('id');
                this.HttpService.getData('api/admin/menu_sgp_get/' + params.get('id') + '/',).subscribe((response: any) => {
                    this.ConnectionAuthFormData = response.data;
                    this.cd.detectChanges();
                });
            }
        });

    }



    goToList() {
        this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {
            queryParams: { company_id: this.ConnectionAuthFormData.company_id, cmp_name: this.ConnectionAuthFormData.cmp_name }
        });

    }

    statusOptions = [
        { name: 'No Auth', value: 'no_auth' },
        { name: 'API Key', value: 'api_key' },
        { name: 'Bearer Token', value: 'bearer_token' },
        { name: 'JWT Bearer', value: 'jwt_bearer' },
        { name: 'Basic Auth', value: 'basic_auth' }
    ];


    ngOnInit() {
    }

    checkDuplicateConnectionName() {

        const names = this.ConnectionAuthFormData.authdetails.map((x: any) => x.name?.trim().toLowerCase()).filter((x: string) => x);

        let duplicateIndex = -1;

        names.forEach((name: string, index: number) => {
            if (names.indexOf(name) !== index && duplicateIndex === -1) {
                duplicateIndex = index;
            }
        });

        const hasDuplicate = duplicateIndex !== -1;

        // this.SaveCliked = hasDuplicate;

        if (hasDuplicate) {

            // Clear duplicate value
            this.ConnectionAuthFormData.authdetails[duplicateIndex].name = '';

            this.snackBar.open(
                `⚠️ Connection Name Already Exists For ${this.ConnectionAuthFormData.cmpname}`,
                'Close',
                {
                    duration: 4000,
                    horizontalPosition: 'center',
                    verticalPosition: 'top',
                    panelClass: ['warning-snackbar']
                }
            );

            return true;
        }

        return false;
    }

    save() {



        this.HttpService.postData('api/admin/SaveConnectionAuth/', this.ConnectionAuthFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

            if (response.type === 'success') {
                this._router.navigate(['/admin/api_mgmt/connection_auth/list'], {
                    queryParams: { company_id: this.ConnectionAuthFormData.company_id,cmp_name: this.ConnectionAuthFormData.cmp_name }
                });
            }else{
                this.SaveCliked = false;
            }
        });

    }

    canAddRow(): boolean {
        const lastRow = this.ConnectionAuthFormData.authdetails[this.ConnectionAuthFormData.authdetails.length - 1];

        return !!(
            lastRow.name?.trim() &&
            lastRow.auth_type
        );
    }

    addRow() {
        if (!this.canAddRow()) {
            this.snackBar.open(
                'Please fill all fields before adding a new row',
                'Close',
                { duration: 3000 }
            );
            return;
        }
        this.ConnectionAuthFormData.authdetails.push({
            s_no: this.ConnectionAuthFormData.authdetails.length + 1,
            name: '',
            auth_type: ''
        });
    }
    removeRow(index: number) {

        this.ConnectionAuthFormData.authdetails.splice(index, 1);

        // Re-number S No
        this.ConnectionAuthFormData.authdetails.forEach(
            (item: any, i: number) => {
                item.s_no = i + 1;
            }
        );
    }



}
