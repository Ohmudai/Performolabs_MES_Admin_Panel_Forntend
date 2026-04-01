import { Component, ViewChild } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatSelectModule } from '@angular/material/select';
import { RouterLink } from '@angular/router';
import { ActivatedRoute, Router } from '@angular/router';
import { NgForm } from '@angular/forms';
import { NgIf } from '@angular/common';
import { NgSelectModule } from '@ng-select/ng-select';
import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';
import { SelectBoxComponent } from '../../../../../form_components/select-box/select.component';
import { TextboxComponent } from '../../../../../form_components/text-box/text.component';
import { NumberboxComponent } from '../../../../../form_components/number-box/number.component';
import { HttpService } from '../../../../../theme/shared/service/http.service';


@Component({
  selector: 'app-defect_mas',
  standalone: true,
  imports: [MatCardModule, MatMenuModule, SelectBoxComponent, MatButtonModule, RouterLink, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, NgSelectModule, TextboxComponent],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddDefectMasComponent {

  private _unsubscribeAll: Subject<any>;

  DefectMasFormData: any = {
    status: '1',
    country: 'India',
    id: '',

  };

  category_list: any = [{ name: 'Category 1', value: '1' }, { name: 'Category 2', value: '2' }];

  companySB: any = [];
  DefectMasFormSubmitted: boolean = false;

  constructor(private _activatedRoute: ActivatedRoute,
    private HttpService: HttpService,
    private _router: Router,) {

    this._unsubscribeAll = new Subject();

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('id')) {
        this.HttpService.getData('api/defect/' + params.get('id') + '/',).subscribe((response: any) => {
          this.DefectMasFormData = response.data;
        });

      }
    });

    // this.HttpService.postData('masters/CompanySB', {}).subscribe((response: any) => {
    //   this.companySB = response.result;

    // });

  }


  ngOnInit() {
  }

  menuRights: any = {};

  ngAfterViewInit() {

    // this.MenuRightsService.menuData$.pipe(takeUntil(this._unsubscribeAll)).subscribe((data) => {
    //     this.menuRights = data;
    // });

  }

  save() {
    if (this.DefectMasFormData.id != '') {
      this.HttpService.postData('api/defect/' + this.DefectMasFormData.id + '/', this.DefectMasFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

        if (response.type === 'success') {
          this._router.navigateByUrl('/masters/defect_mas/list');
        }
        this.DefectMasFormSubmitted = false;
      });

    } else {
      this.HttpService.postData('api/defect', this.DefectMasFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

        if (response.type === 'success') {
          this._router.navigateByUrl('/masters/defect_mas/list');
        }
        this.DefectMasFormSubmitted = false;
      });
    }


  }

}
