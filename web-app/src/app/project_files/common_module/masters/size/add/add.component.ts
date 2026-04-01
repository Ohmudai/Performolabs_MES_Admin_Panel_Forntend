import { Component, OnInit, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { HttpService } from './../../../../../theme/shared/service/http.service';

import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-add-size',
  standalone: true,
  imports: [
    SharedModule,
    FormsModule,
    TextboxComponent,
    SelectBoxComponent
  ],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddSizeComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  companyData: any = {};

  statusOptions = [
    { name: 'Enabled', value: true },
    { name: 'Disabled', value: false }
  ];

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private HttpService: HttpService
  ) { }

  ngOnInit() {
    this.cd.detectChanges();
  }

  goToList() {
    this.router.navigate(['/com_md/masters/size/list']);
  }



  ActivityFormSubmitted: boolean = false;

  save() {

    this.ActivityFormSubmitted = true;

    this.HttpService.postData('api/size/', this.companyData).pipe(takeUntil(this.destroy$)).subscribe((response: any) => {

      if (response.type === 'success') {
        this.router.navigate(['/com_md/masters/size/list']);
      }

      this.ActivityFormSubmitted = false;
    });
  }


  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

