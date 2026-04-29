import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { TenantService } from 'src/app/theme/shared/service/tenant-services';
import { CompanyService } from 'src/app/theme/shared/service/company-services';
import { CommonService } from 'src/app/theme/shared/service/common-service';
import { RoleService } from 'src/app/theme/shared/service/role-service';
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
    private roleService: RoleService,
    private commonService: CommonService,
    private tenantService: TenantService,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadDropdowns();
    this.route.paramMap.subscribe((params) => {
      this.tenantId = params.get('id');
      this.isEditMode = !!this.tenantId;

      if (this.isEditMode) {
        this.loadRolesData();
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
    if (!this.formData.tenant_id) {
      this.companyList = [];
    }
    if (!this.formData.tenant_id) {
      this.departmentList = [];
    }
    if (!this.formData.tenant_id) {
      this.roleList = [];
    }
  }
  loadCompaniesById(companyId: any) {
    this.commonService.getCompaniesById(companyId).subscribe((res) => {
      this.companyList = res;
      this.cd.detectChanges();
    });
  }

  loadRolesData() {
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

  isFormValid(): boolean {
    // Check required fields
    if (!this.formData.name) return false;

    return true;
  }

  saveTenant() {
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
    if (cleanData.tenant_id) cleanData.tenant_id = cleanData.tenant_id.trim();
    console.log('a', this.formData);
    if (this.isEditMode) {
      this.updateRole(cleanData);
    } else {
      this.createRole(cleanData);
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

  createRole(cleanData: any) {
    this.roleService.createRoles(cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Role created successfully');
      },
      error: (error) => {
        // Handle duplicate username/email errors here
        if (error) {
          if (error.error.error.includes('username')) {
            this.toastr.error('Username already exists');
          } else if (error.error.error.includes('email')) {
            this.toastr.error('Email already exists');
          } else {
            this.toastr.error('Error creating company. Please try again.');
          }
        }
      }
    });
  }

  updateRole(cleanData: any) {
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
  ontenantChange(tenantId: number) {
    console.log('Selected tenant ID:', tenantId);
    const companyId = this.tenantList.find((tenant) => tenant.id === Number(tenantId))?.company_id;

    this.commonService.getCompaniesById(companyId).subscribe((res) => {
      const data = res;

      this.companyList = Array.isArray(data) ? data : [data];
      this.cd.detectChanges();
    });

    this.commonService.getRoles().subscribe((res) => {
      const seen = new Map();

      this.roleList = res
        .filter((role: any) => role.tenant_id === Number(tenantId))
        .filter((role: any) => {
          if (!seen.has(role.name)) {
            console.log('Adding role to list:', role.name);
            seen.set(role.name, true);
            return true;
          }
          return false;
        });
      this.cd.detectChanges();
    });

    this.commonService.getDepartments().subscribe((res) => {
      this.departmentList = res.filter((dept: any) => dept.tenant === Number(tenantId));
      this.cd.detectChanges();
    });
  }

  onCompanyChange() {}
  goToList() {
    this.router.navigate(['/admin/roles/list']);
  }
}
