

import { Component, ChangeDetectorRef } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from '../../../../../form_components/text-box/text.component';
import { NumberboxComponent } from '../../../../../form_components/number-box/number.component';
import { SelectBoxComponent } from '../../../../../form_components/select-box/select.component';
import { DateboxComponent } from '../../../../../form_components/date-box/date.component';
import { HttpService } from '../../../../../theme/shared/service/http.service';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-fabric_grn',
  standalone: true,
  imports: [SharedModule, TextboxComponent, DateboxComponent, NumberboxComponent, SelectBoxComponent],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddFabricGrnComponent {

  private _unsubscribeAll: Subject<any>;

  RollInwardFormData: any = {
    roll_list: []
  };

  constructor(private _activatedRoute: ActivatedRoute, private HttpService: HttpService, private _router: Router, private cd: ChangeDetectorRef) {

    this._unsubscribeAll = new Subject();

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('grn_id')) {
        this.RollInwardFormData.fab_po_id = params.get('grn_id');
        this.HttpService.getData('api/fab_grn/' + params.get('grn_id') + '/',).subscribe((response: any) => {
          this.RollInwardFormData = response.data;
          this.cd.detectChanges();
        });

      }
    });

  }


  ngOnInit() {
  }

  caclTotal() {
    this.RollInwardFormData.act_rolls = 0;
    this.RollInwardFormData.act_qty = 0;
    this.RollInwardFormData.roll_list.forEach((r: any) => {
      if (Number(r.roll_wt) > 0) {
        this.RollInwardFormData.act_qty += Number(r.roll_wt);
        this.RollInwardFormData.act_rolls += 1;
      }

    });
  }

  save() {

    let d: any = {
      value: JSON.stringify(this.RollInwardFormData)
    }

    this.HttpService.postData('api/fab_grn/update/', d).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

      if (response.type === 'success') {
        this._router.navigate(['/fabric/trans/fab_grn/bar'], {
          queryParams: { grn_id: response.data.grn_id, fab_po_id: response.data.fab_po_id }
        });
      }
    });

  }

  Index(index: any, user: any) {
    return index;
  }

  naviagate() {
    this._router.navigate(['/fabric/trans/fab_grn/list'], {
      queryParams: { po_fab_id: this.RollInwardFormData.fab_po_id }
    });
  }

  statusOptions = [
    { name: 'Enabled', value: true },
    { name: 'Disabled', value: false }
  ];

}
