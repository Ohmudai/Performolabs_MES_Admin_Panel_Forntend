import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { TenantService } from 'src/app/theme/shared/service/tenant-services';
import { CompanyService } from 'src/app/theme/shared/service/company-services';
import { CommonService } from 'src/app/theme/shared/service/common-service';
import { ToastrService } from 'ngx-toastr';
import { HttpErrorResponse } from '@angular/common/http';
@Component({
  selector: 'app-add',
  imports: [SharedModule, FormsModule],
  templateUrl: './add.html',
  styleUrls: ['./add.scss']
})
export class Add implements OnInit {
  isEditMode = false;
  tenantId: any;
  formSubmitted = false;

  formData: any = {
    name: '',
    tenant_id: ''
  };

  tenantList: any[] = [];
  companyList: any[] = [];
  departmentList: any[] = [];
  roleList: any[] = [];
  statusList = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 }
  ];

  // Validation patterns
  validationPatterns = {
    username: /^[a-zA-Z0-9_]{3,50}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[0-9]{10,15}$/,
    name: /^[a-zA-Z\s]{2,50}$/,
    tenant_id: /^[0-9]+$/
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private commonService: CommonService,
    private tenantService: TenantService,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.route.paramMap.subscribe((params) => {
      this.tenantId = params.get('id');
      this.isEditMode = !!this.tenantId;
      this.loadDropdowns();
      if (this.isEditMode) {
        this.loadTenantData();
      } else {
        this.resetForm();
      }
    });
  }
  loadDropdowns() {
    this.commonService.getCompanies().subscribe((res) => {
      this.companyList = res;
      this.cd.detectChanges();
    });
  }
  loadTenantData() {
    this.tenantService.getTenantById(this.tenantId).subscribe((res: any) => {
      const tenantData = res.data || res;
      setTimeout(() => {
        this.formData = {
          ...tenantData,
          name: tenantData.name || '',
          tenant_id: tenantData.id || ''
        };
        this.cd.detectChanges();
      });
    });
  }

  // Validation methods
  isFieldInvalid(fieldName: string): boolean {
    return this.formSubmitted && !this.formData[fieldName];
  }

  validateEmail(): boolean {
    if (!this.formData.email) return false;
    return this.validationPatterns.email.test(this.formData.email);
  }

  validatePhone(): boolean {
    if (!this.formData.phone) return false;
    return this.validationPatterns.phone.test(this.formData.phone);
  }

  isFormValid(): boolean {
    // Check required fields
    if (!this.formData.name) return false;

    return true;
  }

  saveTenant() {
    console.log('Form data before submission:', this.formData);
    this.formSubmitted = true;

    if (!this.isFormValid()) {
      const firstError = document.querySelector('.is-invalid');
      console.log('Form is invalid. First error field:');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const cleanData = { ...this.formData };

    if (cleanData.name) cleanData.name = cleanData.name.trim();
    if (cleanData.company) cleanData.company = cleanData.company.trim();

    if (this.isEditMode) {
      this.updateTenant(cleanData);
    } else {
      this.createTenant(cleanData);
    }
  }

  resetForm() {
    this.formSubmitted = false;
    this.formData = {
      name: '',
      tenant_id: '',
      company_id: ''
    };
  }

  createTenant(cleanData: any) {
    this.tenantService.createTenant(cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Tenant created successfully');
      },
      error: (error) => {
        if (error) {
          if (error.error.error.includes('username')) {
            this.toastr.error('Username already exists');
          } else if (error.error.error.includes('email')) {
            this.toastr.error('Email already exists');
          } else {
            this.toastr.error('Error creating tenant. Please try again.');
          }
        }
      }
    });
  }

  updateTenant(cleanData: any) {
    this.tenantService.updateTenant(this.tenantId, cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Tenant updated successfully');
      },
      error: (error) => {
        console.error('Error updating tenant:', error);
        this.toastr.error('Error updating tenant. Please try again.');
      }
    });
  }

  goToList() {
    this.router.navigate(['/admin/tenant/list']);
  }
}
