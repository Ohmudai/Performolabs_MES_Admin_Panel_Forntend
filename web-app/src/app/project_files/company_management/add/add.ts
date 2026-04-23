import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router, ActivatedRoute,NavigationEnd } from '@angular/router';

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
  companyId: any;
  formSubmitted = false;

  formData: any = {
    name: '',
    tenant_id: '',
    company_type: '',
    address: '',
    email: '',
    website: '',
    registration_number: '',
    code: '',
    phone: '',
    tax_id: ''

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
    private companyService: CompanyService,
    private commonService: CommonService,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
   this.loadDropdowns();
   

    this.route.paramMap.subscribe((params) => {
     
      this.companyId = params.get('id');
      this.isEditMode = !!this.companyId;

      if (this.isEditMode) {
        this.loadCompanyData();
      } else {
        this.resetForm();
      }
    });
  }
  loadDropdowns() {
    
    this.commonService.getTenants().subscribe((res) => {
      this.tenantList = res;
      this.cd.detectChanges();
    });
  }


  loadCompanyData() {
    this.companyService.getCompanyById(this.companyId).subscribe((res: any) => {
      const companyData = res.data || res;
      setTimeout(() => {
        this.formData = {
          ...companyData,
          name: companyData.name || '',
          tenant_id: companyData.tenant || ''
        };
        this.cd.detectChanges();
      });
    });
  }

  // Validation methods
  isFieldInvalid(fieldName: string): boolean {
    return this.formSubmitted && !this.formData[fieldName];
  }

 


  // validateTenantId(): boolean {
  //   if (!this.formData.tenant_id) return false;
  //   return this.validationPatterns.tenant_id.test(this.formData.tenant_id);
  // }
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
    if (!this.formData.email || !this.validateEmail()) return false;
    if(!this.formData.tenant_id) return false;
    if(!this.formData.company_type || this.formData.company_type.trim() === '') return false;
    if(!this.formData.address || this.formData.address.trim() === '') return false;
    if(!this.formData.code || this.formData.code.trim() === '') return false;
    if(!this.formData.phone || this.formData.phone.trim() === '') return false;
  

    return true;
  }

  saveCompany() {
    console.log('Form data before submission:', this.formData);
    this.formSubmitted = true;

    if (!this.isFormValid()) {
      // Scroll to first error
      const firstError = document.querySelector('.is-invalid');
      console.log('Form is invalid. First error field:');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const cleanData = { ...this.formData };

    // Clean up data
    if (cleanData.name) cleanData.name = cleanData.name.trim();
    if(cleanData.company_type) cleanData.company_type = cleanData.company_type.trim();
    if(cleanData.address) cleanData.address = cleanData.address.trim();
    if(cleanData.email) cleanData.email = cleanData.email.trim();
    if(cleanData.website) cleanData.website = cleanData.website.trim();
    if(cleanData.registration_number) cleanData.registration_number = cleanData.registration_number.trim();
    if(cleanData.code) cleanData.code = cleanData.code.trim();
    if(cleanData.phone) cleanData.phone = cleanData.phone.trim();
    if(cleanData.tax_id) cleanData.tax_id = cleanData.tax_id.trim();

   

    if (this.isEditMode) {
      this.updateCompany(cleanData);
     
    } else {
      this.createCompany(cleanData);
    
    }
  }

  resetForm() {
    this.formSubmitted = false;
    this.formData = {
      companyname: '',
      tenant_id: '',
      companyType: '',
      address: '',
      email: '',
      website: '',
      registrationNumber: '',
      companyCode: '',
    
    };
  }

  createCompany(cleanData: any) {
    this.companyService.createCompany(cleanData).subscribe({
      next: () => {
        this.goToList();
          this.toastr.success('Company created successfully');
      },
      error: (error) => {
        
        // Handle duplicate username/email errors here
        if (error) {
          if(error.error.error.includes('username')) {
            this.toastr.error('Username already exists');
          }
          else if(error.error.error.includes('email')) {
            this.toastr.error('Email already exists');
          }
          else {
            this.toastr.error('Error creating company. Please try again.');
          }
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

  updateCompany(cleanData: any) {
    console.log('Clean data for update:', cleanData);
    this.companyService.updateCompany(this.companyId, cleanData).subscribe({
      next: () => {
        this.goToList();
         this.toastr.success('Company updated successfully');
      },
      error: (error) => {
        console.error('Error updating company:', error);
        alert('Error updating company. Please try again.');
      }
    });
  }

  goToList() {
    this.router.navigate(['/admin/company/list']);
  }
}
