import { Component, OnInit, ChangeDetectorRef, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { HttpService } from './../../../../../theme/shared/service/http.service';

import { takeUntil } from 'rxjs/operators';
import { Subject } from 'rxjs';

@Component({
  selector: 'app-add-company',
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
export class AddCompanyComponent implements OnInit, OnDestroy {

  private destroy$ = new Subject<void>();

  companyData: any = {
    name: '',
    phone_no: '',
    address1: '',
    address2: '',
    city: '',
    state: '',
    country: 'India',
    gst_in: '',
    pan_no: '',
    status: true,
    created_by: 'admin',
    updated_by: 'admin'
  };

  statusOptions = [
    { name: 'Enabled', value: true },
    { name: 'Disabled', value: false }
  ];

  ActivityFormSubmitted: boolean = false;

  // Edit mode properties
  isEditMode: boolean = false;
  companyId: string | null = null;

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private cd: ChangeDetectorRef,
    private HttpService: HttpService
  ) { }

  ngOnInit() {
    // Check if an ID is passed in the route params (edit mode)
    this.route.params.pipe(takeUntil(this.destroy$)).subscribe(params => {
      if (params['id']) {
        this.isEditMode = true;
        this.companyId = params['id'];
        this.loadCompanyData(this.companyId!);
      }
    });

    this.cd.detectChanges();
  }

  goToList() {
    this.router.navigate(['/com_md/masters/company/list']);
  }

  // Load company data for edit mode
  loadCompanyData(id: string) {
    this.HttpService.getData(`api/company/${id}/`)
      .pipe(takeUntil(this.destroy$))
      .subscribe((response: any) => {
        if (response.status && response.result) {
          const company = response.result;
          this.companyData = {
            name: company.name || '',
            phone_no: company.phone_no || '',
            address1: company.address1 || '',
            address2: company.address2 || '',
            city: company.city || '',
            state: company.state || '',
            country: company.country || 'India',
            gst_in: company.gst_in || '',
            pan_no: company.pan_no || '',
            status: company.status,
            created_by: company.created_by || 'admin',
            updated_by: 'admin'
          };
          this.cd.detectChanges();
        }
      });
  }

  save() {

    this.ActivityFormSubmitted = true;

    // Ensure status is boolean
    if (typeof this.companyData.status === 'string') {
      this.companyData.status =
        this.companyData.status === 'true' || this.companyData.status === '1';
    }

    if (this.isEditMode && this.companyId) {
      // Update existing company
      this.companyData.id = this.companyId;
      this.HttpService.putData(`api/company/${this.companyId}/`, this.companyData)
        .pipe(takeUntil(this.destroy$))
        .subscribe((response: any) => {

          if (response.type === 'success' || response.status) {
            this.router.navigate(['/com_md/masters/company/list']);
          }

          this.ActivityFormSubmitted = false;
        });
    } else {
      // Create new company
      this.HttpService.postData('api/company/', this.companyData)
        .pipe(takeUntil(this.destroy$))
        .subscribe((response: any) => {

          if (response.type === 'success' || response.status) {
            this.router.navigate(['/com_md/masters/company/list']);
          }

          this.ActivityFormSubmitted = false;
        });
    }
  }

  ngOnDestroy() {
    this.destroy$.next();
    this.destroy$.complete();
  }
}