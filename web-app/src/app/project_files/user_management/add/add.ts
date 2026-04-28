import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router, ActivatedRoute } from '@angular/router';
import { ClientUserService } from 'src/app/theme/shared/service/client-user';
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
  userId: any;
  formSubmitted = false;

  formData: any = {
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone_number: '',
    designation: '',
    employee_id: '',
    status_id: 1,
    tenant_id: null,
    company_id: null,
    department_id: null,
    role_id: null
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
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    phone: /^[0-9]{10,12}$/,
    name: /^[a-zA-Z\s]{2,50}$/
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private clientUserService: ClientUserService,
    private commonService: CommonService,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
    this.loadDropdowns();

    this.route.paramMap.subscribe((params) => {
      this.userId = params.get('id');
      this.isEditMode = !!this.userId;

      if (this.isEditMode) {
        this.loadUserData();
      } else {
        this.resetForm();
      }
    });
  }
  onTenantChange() {
    this.formData.company_id = null;
    this.formData.department_id = null;

    if (!this.formData.tenant_id) return;

    this.commonService.getCompanies(this.formData.tenant_id).subscribe((res) => {
      this.companyList = res;
    });
  }
  onCompanyChange() {
    this.formData.department_id = null;

    if (!this.formData.company_id) return;

    this.commonService.getDepartments(this.formData.company_id).subscribe((res) => {
      this.departmentList = res;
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

  loadUserData() {
    this.clientUserService.getUserById(this.userId).subscribe((res: any) => {
      const userData = res.data || res;
      setTimeout(() => {
        this.formData = {
          ...userData,
          password: '',
          username: userData.username || '',
          email: userData.email || '',
          company_id: userData.company_id || null
        };
        this.ontenantChange(Number(userData.tenant_id));
        this.cd.detectChanges();
      });
    });
  }

  // Validation methods
  isFieldInvalid(fieldName: string): boolean {
    return this.formSubmitted && !this.formData[fieldName];
  }

  validateUsername(): boolean {
    if (!this.formData.username) return false;
    return this.validationPatterns.username.test(this.formData.username);
  }

  validateEmail(): boolean {
    if (!this.formData.email) return false;
    return this.validationPatterns.email.test(this.formData.email);
  }

  validatePassword(): boolean {
    if (this.isEditMode && !this.formData.password) return true;
    if (!this.formData.password) return false;
    return this.validationPatterns.password.test(this.formData.password);
  }

  validatePhone(): boolean {
    if (!this.formData.phone_number) return true;
    return this.validationPatterns.phone.test(this.formData.phone_number);
  }

  validateFirstName(): boolean {
    if (!this.formData.first_name) return true;
    return this.validationPatterns.name.test(this.formData.first_name);
  }

  validateLastName(): boolean {
    if (!this.formData.last_name) return true;
    return this.validationPatterns.name.test(this.formData.last_name);
  }

  validateEmployeeId(): boolean {
    if (!this.formData.employee_id) return true;
    return this.formData.employee_id.length <= 50;
  }

  validateDesignation(): boolean {
    if (!this.formData.designation) return true;
    return this.formData.designation.length <= 100;
  }

  getPasswordStrength(): string {
    if (!this.formData.password) return '';
    const password = this.formData.password;
    let strength = 0;
    if (password.length >= 8) strength++;
    if (password.match(/[a-z]/)) strength++;
    if (password.match(/[A-Z]/)) strength++;
    if (password.match(/[0-9]/)) strength++;
    if (password.match(/[@$!%*?&]/)) strength++;

    if (strength <= 2) return 'Weak';
    if (strength <= 4) return 'Medium';
    return 'Strong';
  }

  getPasswordStrengthClass(): string {
    const strength = this.getPasswordStrength();
    if (strength === 'Weak') return 'text-danger';
    if (strength === 'Medium') return 'text-warning';
    if (strength === 'Strong') return 'text-success';
    return '';
  }

  isFormValid(): boolean {
    // Check required fields
    if (!this.formData.username || !this.validateUsername()) return false;
    if (!this.formData.email || !this.validateEmail()) return false;
    if (!this.isEditMode && (!this.formData.password || !this.validatePassword())) return false;
    if (!this.formData.tenant_id) return false;
    if (!this.formData.company_id) return false;
    if (!this.formData.department_id) return false;
    if (!this.formData.role_id) return false;

    // Check optional fields if they have values
    if (this.formData.phone_number && !this.validatePhone()) return false;
    if (this.formData.first_name && !this.validateFirstName()) return false;
    if (this.formData.last_name && !this.validateLastName()) return false;

    return true;
  }

  saveUser() {
    this.formSubmitted = true;

    if (!this.isFormValid()) {
      // Scroll to first error
      const firstError = document.querySelector('.is-invalid');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const cleanData = { ...this.formData };

    // Clean up data
    if (cleanData.username) cleanData.username = cleanData.username.trim();
    if (cleanData.email) cleanData.email = cleanData.email.trim();
    if (cleanData.first_name) cleanData.first_name = cleanData.first_name.trim();
    if (cleanData.last_name) cleanData.last_name = cleanData.last_name.trim();
    if (cleanData.phone_number) cleanData.phone_number = cleanData.phone_number.trim();
    if (cleanData.designation) cleanData.designation = cleanData.designation.trim();
    if (cleanData.employee_id) cleanData.employee_id = cleanData.employee_id.trim();

    // Remove password if empty in edit mode
    if (this.isEditMode && !cleanData.password) {
      delete cleanData.password;
    }

    if (this.isEditMode) {
      this.updateUser(cleanData);
    } else {
      this.createUser(cleanData);
    }
  }

  resetForm() {
    this.formSubmitted = false;
    this.formData = {
      username: '',
      email: '',
      password: '',
      first_name: '',
      last_name: '',
      phone_number: '',
      designation: '',
      employee_id: '',
      status_id: 1,
      tenant_id: null,
      company_id: null,
      department_id: null,
      role_id: null
    };
  }

  createUser(cleanData: any) {
    this.clientUserService.createUser(cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('User created successfully');
      },
      error: (error) => {
        // Handle duplicate email errors here
        this.toastr.error(error.error.error);
      }
    });
  }

  updateUser(cleanData: any) {
    this.clientUserService.updateUser(this.userId, cleanData).subscribe({
      next: () => {
        this.goToList();
        this.toastr.success('User updated successfully');
      },
      error: (error) => {
        if (error) {
          if (error.error.message.includes(`${cleanData.email}`)) {
            this.toastr.error('Email already exists');
          } else {
            this.toastr.error('Error creating user. Please try again.');
          }
        }
      }
    });
  }

  goToList() {
    this.router.navigate(['/admin/client_users/list']);
  }
}
