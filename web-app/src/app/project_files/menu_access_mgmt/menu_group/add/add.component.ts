

import { Component, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from '.././../../../form_components/text-box/text.component';
import { NumberboxComponent } from '.././../../../form_components/number-box/number.component';
import { SelectBoxComponent } from '.././../../../form_components/select-box/select.component';
import { HttpService } from '../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { BasePopupPositionParams } from 'node_modules/ag-grid-community/dist/types/src/agStack/interfaces/iPopup';

@Component({
  selector: 'app-menu_group',
  standalone: true,
  imports: [SharedModule, TextboxComponent, SelectBoxComponent, NumberboxComponent],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddMenuGroupComponent {

  private _unsubscribeAll: Subject<any>;

  SaveCliked: boolean = false;

  MenuGroupFormData: any = {
    s_no: '1',
    status: true
  };

  constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef) {

    this._unsubscribeAll = new Subject();

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('id')) {
        this.MenuGroupFormData.fab_po_id = params.get('id');
        this.HttpService.getData('api/admin/menu_gp_get/' + params.get('id') + '/',).subscribe((response: any) => {
          this.MenuGroupFormData = response.data;
          this.cd.detectChanges();
        });

      }
    });

  }



  goToList() {
    this._router.navigate(['/admin/menu_mgmt/menu_group/list']);

  }

  statusOptions = [
    { name: 'Enabled', value: true },
    { name: 'Disabled', value: false }
  ];


  ngOnInit() {
  }

  save() {

    this.HttpService.postData('api/admin/save_menugroup/', this.MenuGroupFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

      if (response.type === 'success') {
        this._router.navigate(['/admin/menu_mgmt/menu_group/list']);
      }
    });

  }

  formatText(): void {
    let value = this.MenuGroupFormData.name;
    value = value.replace(/\s+/g, '_');
    value = value.replace(/[^a-zA-Z0-9_]/g, '');
    value = value.toLowerCase();
    this.MenuGroupFormData.unique_id = value;
  }



}
