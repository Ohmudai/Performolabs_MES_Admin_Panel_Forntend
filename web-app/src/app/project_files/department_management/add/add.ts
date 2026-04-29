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
@Component({
  selector: 'app-add',
  imports: [SharedModule, FormsModule],
  templateUrl: './add.html',
  styleUrls: ['./add.scss']
})
export class Add implements OnInit {
  isEditMode = false;
  departmentId: any;
  formSubmitted = false;

  formData: any = {
    name: '',
    code: '',
    description: '',
    cost_center_code: '',
    is_active: 1,
    tenant: null,
    company: null,
    manager: null
  };

  tenantList: any[] = [];
  companyList: any[] = [];
  departmentList: any[] = [];
  roleList: any[] = [];
  managerList: any[] = [];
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
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadDropdowns();

    this.route.paramMap.subscribe((params) => {
      this.departmentId = params.get('id');
      this.isEditMode = !!this.departmentId;

      if (this.isEditMode) {
        this.loadUserData();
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
    this.commonService.getCompanies().subscribe((res) => {
      this.companyList = res;
      this.cd.detectChanges();
    });
    this.commonService.getDepartments().subscribe((res) => {
      this.departmentList = res;
      this.cd.detectChanges();
    });
    this.commonService.getRoles().subscribe((res) => {
      const seen = new Map();
      this.roleList = res.filter((role: any) => {
        if (!seen.has(role.name)) {
          seen.set(role.name, true);
          return true;
        }
        return false;
      });
      this.cd.detectChanges();
    });
    this.clientUserService.getUsers().subscribe((res) => {
      this.managerList = res;
      this.cd.detectChanges();
    });
  }

  loadUserData() {
    this.departmentService.getDepartmentById(this.departmentId).subscribe((res: any) => {
      const departmentData = res.data || res;
      setTimeout(() => {
        this.formData = {
          ...departmentData,
          is_active: departmentData.is_active ? 1 : 0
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
    if (!this.formData.code) return false;

    if (!this.formData.tenant) return false;
    if (!this.formData.company) return false;

    // Check optional fields if they have values
    if (!this.formData.description) return false;
    if (!this.formData.cost_center_code) return false;
    if (!this.formData.manager) return false;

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
    if (cleanData.name) cleanData.name = cleanData.name.trim();
    if (cleanData.code) cleanData.code = cleanData.code.trim();
    if (cleanData.description) cleanData.description = cleanData.description.trim();
    if (cleanData.cost_center_code) cleanData.cost_center_code = cleanData.cost_center_code.trim();

    // Remove password if empty in edit mode
    if (this.isEditMode && !cleanData.password) {
      delete cleanData.password;
    }

    if (this.isEditMode) {
      this.updateDepartment(cleanData);
    } else {
      this.createUser(cleanData);
    }
  }

  resetForm() {
    this.formSubmitted = false;
    this.formData = {
      name: '',
      code: '',
      description: '',
      cost_center_code: '',
      is_active: 1,
      tenant: null,
      company: null,
      manager: ''
    };
  }

  createUser(cleanData: any) {
    this.departmentService.createDepartment(cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Department created successfully');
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

  updateDepartment(cleanData: any) {
    this.departmentService.updateDepartment(this.departmentId, cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('Department updated successfully');
      },
      error: (error) => {
        this.toastr.error(error.error.error);
      }
    });
  }

  goToList() {
    this.router.navigate(['/admin/department/list']);
  }
  ontenantChange(tenantId: number) {
    const selectedTenant = this.tenantList.find((tenant) => tenant.id == tenantId);
    console.log('Selected Tenant:', selectedTenant);
    const companyId = selectedTenant?.company_id;
    console.log('Company ID:', companyId);
    if (!companyId) {
      console.error('Company ID missing');
      return;
    }
    this.formData.company = companyId;
    this.commonService.getCompaniesById(Number(companyId)).subscribe((res) => {
      this.companyList = [res];
      console.log('Company:', res);
      this.cd.detectChanges();
    });
  }
  onCompanyChange() {}
}
