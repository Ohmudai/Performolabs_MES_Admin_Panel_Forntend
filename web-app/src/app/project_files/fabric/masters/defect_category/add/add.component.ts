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
  selector: 'app-defect_category',
  standalone: true,
  imports: [MatCardModule, MatMenuModule,  MatButtonModule, RouterLink, FormsModule, MatFormFieldModule, MatInputModule, MatSelectModule, MatDatepickerModule, MatNativeDateModule, NgSelectModule, TextboxComponent],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddDefectCategoryComponent {

  private _unsubscribeAll: Subject<any>;

  DefectCategoryFormData: any = {
    status: '1',
    country: 'India',
    id: '',

  };

  unit_list: any = [{ name: 'Unit 1', value: '1' }, { name: 'Unit 2', value: '2' }];

  companySB: any = [];
  DefectCategoryFormSubmitted: boolean = false;

  constructor(private _activatedRoute: ActivatedRoute,
    private HttpService: HttpService,
    private _router: Router) {

    this._unsubscribeAll = new Subject();

    this._activatedRoute.queryParamMap.pipe(takeUntil(this._unsubscribeAll)).subscribe(params => {
      if (params.has('id')) {
        this.HttpService.getData('api/defect-category/' + params.get('id') + '/',).subscribe((response: any) => {
          this.DefectCategoryFormData = response.data;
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
    if (this.DefectCategoryFormData.id != '') {
      this.HttpService.postData('api/defect-category/' + this.DefectCategoryFormData.id + '/', this.DefectCategoryFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

        if (response.type === 'success') {
          this._router.navigateByUrl('/masters/defect_category/list');
        }
        this.DefectCategoryFormSubmitted = false;
      });

    } else {
      this.HttpService.postData('api/defect-category', this.DefectCategoryFormData).pipe(takeUntil(this._unsubscribeAll)).subscribe((response: any) => {

        if (response.type === 'success') {
          this._router.navigateByUrl('/masters/defect_category/list');
        }
        this.DefectCategoryFormSubmitted = false;
      });
    }


  }

}
