import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router, ActivatedRoute } from '@angular/router';
import { DepartmentService } from 'src/app/theme/shared/service/department-services';
import { CommonService } from 'src/app/theme/shared/service/common-service';
import { ToastrService } from 'ngx-toastr';
import { ClientUserService } from 'src/app/theme/shared/service/client-user';
import { TermsAndConditionsService } from 'src/app/theme/shared/service/terms-and-conditions-services';
import { QuillModule } from 'ngx-quill';
@Component({
  selector: 'app-add',
  imports: [SharedModule, FormsModule, QuillModule],
  templateUrl: './add.html',
  styleUrls: ['./add.scss']
})
export class Add implements OnInit {
  isEditMode = false;
  termsAndConditionsId: any;
  formSubmitted = false;

  formData: any = {
    title: '',
    version: '',
    content: '',
    is_active: 1,
    company: null,
    terms_type: null
  };

  companyList: any[] = [];

  statusList = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 }
  ];

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private commonService: CommonService,
    private clientUserService: ClientUserService,
    private departmentService: DepartmentService,
    private termsAndConditionsService: TermsAndConditionsService,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadDropdowns();

    this.route.paramMap.subscribe((params) => {
      this.termsAndConditionsId = params.get('id');
      this.isEditMode = !!this.termsAndConditionsId;

      if (this.isEditMode) {
        this.loadUserData();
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

  loadUserData() {
    this.termsAndConditionsService.getTermsAndConditionsById(this.termsAndConditionsId).subscribe((res: any) => {
      const termsAndConditionsData = Array.isArray(res.data) ? res.data[0] : res.data || res;
     
      setTimeout(() => {
        this.formData = {
          title: termsAndConditionsData[0].title,
          version: termsAndConditionsData[0].version,
          content: termsAndConditionsData[0].content,
          company: termsAndConditionsData[0].company,
          terms_type: termsAndConditionsData[0].terms_type,
          is_active: termsAndConditionsData[0].is_active ? 1 : 0
        };
        this.cd.detectChanges();
      });
    });
  }

  // Validation methods
  isFieldInvalid(fieldName: string): boolean {
    return this.formSubmitted && !this.formData[fieldName];
  }

  isFormValid(): boolean {
    // Check required fields
    if (!this.formData.title) return false;
    if (!this.formData.version) return false;

    if (!this.formData.content) return false;
    if (!this.formData.terms_type) return false;
    if(this.formData.terms_type ==="GLOBAL"){
      if (!this.formData.company) return true;
    }
    else{
       if(this.formData.terms_type ==="COMPANY"){
        if (!this.formData.company) return false;
       }
       else{
        return true;
       }
    }

    return true;
  }

  saveUser() {
    this.formSubmitted = true;
    console.log('Form Data:', this.formData);
    if (!this.isFormValid()) {
      // Scroll to first error
      const firstError = document.querySelector('.is-invalid');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      console.log('Form is invalid');
      return;
    }

    const cleanData = { ...this.formData };

    // Clean up data
    if (cleanData.title) cleanData.title = cleanData.title.trim();
    if (cleanData.version) cleanData.version = cleanData.version.trim();
    if (cleanData.content) cleanData.content = cleanData.content.trim();
    if (cleanData.terms_type) cleanData.terms_type = cleanData.terms_type.trim();
    if(this.formData.terms_type ==="GLOBAL"){
      cleanData.company = null;
    }
    if (this.isEditMode) {
      this.updateTermsAndConditions(cleanData);
    } else {
      this.createTermsAndConditions(cleanData);
    }
  }

  resetForm() {
    this.formSubmitted = false;
    this.formData = {
      title: '',
      version: '',
      content: '',
      is_active: 1,
      company: null,
      terms_type: null
    };
  }

  createTermsAndConditions(cleanData: any) {
    this.termsAndConditionsService.createTermsAndConditions(cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Terms and Conditions created successfully');
      },
      error: (error) => {
        if (error) {
          this.toastr.error(error.error.error);
        }
      }
    });
  }

  private handleErrorMessage(errorMessage: string) {
    if (errorMessage.toLowerCase().includes('username')) {
      this.toastr.warning('Username already exists');
    } else if (errorMessage.toLowerCase().includes('email')) {
      this.toastr.warning('Email already exists');
    } else {
      this.toastr.error(errorMessage || 'Error creating user. Please try again.');
    }
  }

  updateTermsAndConditions(cleanData: any) {
    this.termsAndConditionsService.updateTermsAndConditions(this.termsAndConditionsId, cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Terms and Conditions updated successfully');
      },
      error: (error) => {
        this.toastr.error(error.error.error);
      }
    });
  }

  goToList() {
    this.router.navigate(['/admin/terms-and-conditions/list']);
  }
  // ontenantChange(tenantId: number) {
  //   const selectedTenant = this.tenantList.find((tenant) => tenant.id == tenantId);
  //   console.log('Selected Tenant:', selectedTenant);
  //   const companyId = selectedTenant?.company_id;
  //   console.log('Company ID:', companyId);
  //   if (!companyId) {
  //     console.error('Company ID missing');
  //     return;
  //   }
  //   this.formData.company = companyId;
  //   this.commonService.getCompaniesById(Number(companyId)).subscribe((res) => {
  //     this.companyList = [res];
  //     console.log('Company:', res);
  //     this.cd.detectChanges();
  //   });
  // }
  // onCompanyChange() {}
}
