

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
@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [SharedModule, TextboxComponent, SelectBoxComponent, NumberboxComponent],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddMenuComponent {

  private _unsubscribeAll: Subject<any>;

  SaveCliked: boolean = false;

  SubGroupFormData: any = {
    s_no: '1',
    status: true
  };

  icon_list : any = [];

  constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef) {

    this._unsubscribeAll = new Subject();

        this.icon_list = icon_list 

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('menu_group_id') && params.has('menu_sub_group_id')) {
        this.SubGroupFormData.menu_group_id = params.get('menu_group_id');
        this.SubGroupFormData.menu_sub_group_id = params.get('menu_sub_group_id');
      }
      else if (params.has('id')) {
        this.SubGroupFormData.fab_po_id = params.get('id');
        this.HttpService.getData('api/admin/get_menu/' + params.get('id') + '/',).subscribe((response: any) => {
          this.SubGroupFormData = response.data;
          this.cd.detectChanges();
        });
      }
    });

  }



  goToList() {
    this._router.navigate(['/admin/menu_mgmt/menu/list'], {
      queryParams: { menu_group_id: this.SubGroupFormData.menu_group_id, menu_sub_group_id: this.SubGroupFormData.menu_sub_group_id }
    });

  }

  statusOptions = [
    { name: 'Enabled', value: true },
    { name: 'Disabled', value: false }
  ];


  ngOnInit() {
  }

  save() {

    this.HttpService.postData('api/admin/save_menu/', this.SubGroupFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

      if (response.type === 'success') {
        this._router.navigate(['/admin/menu_mgmt/menu/list'], {
          queryParams: { menu_group_id: this.SubGroupFormData.menu_group_id, menu_sub_group_id: this.SubGroupFormData.menu_sub_group_id }
        });
      }
    });
  }

  formatText(): void {
    let value = this.SubGroupFormData.name;
    value = value.replace(/\s+/g, '_');
    value = value.replace(/[^a-zA-Z0-9_]/g, '');
    value = value.toLowerCase();
    this.SubGroupFormData.unique_id = value;
  }

}
