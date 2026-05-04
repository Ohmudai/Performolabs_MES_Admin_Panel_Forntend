import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { environment } from 'src/environments/environment';
import { CompanyService } from 'src/app/theme/shared/service/company-services';
import { CommonService } from 'src/app/theme/shared/service/common-service';
import { ToastrService } from 'ngx-toastr';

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

  logoFile: File | null = null;
  faviconFile: File | null = null;

  logoPreview: string | null = null;
  faviconPreview: string | null = null;

  formData: any = {
    name: '',
    // tenant_id: '',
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
      const data = res?.data || res;

      this.formData = {
        name: data.name || '',
        // tenant_id: data.tenant_id || data.tenant || '',
        company_type: data.company_type || '',
        address: data.address || '',
        email: data.email || '',
        website: data.website || '',
        // registration_number: data.registration_number || '',
        gst_no: data.gst_no || '',
        pin_code: data.pin_no || '',
        hsn_code: data.hsn_code || '',
        country: data.country || '',
        city: data.city || '',
        state: data.state || '',
        code: data.code || '',
        phone: data.phone || '',
        tax_id: data.tax_id || '',
        logo: data.logo || '',
        favicon: data.favicon || ''
      };

      const baseUrl = environment.apiUrl;

      if (data.logo) {
        this.logoPreview = this.getMediaUrl(data.logo);
      }
      console.log(this.logoPreview);
      if (data.favicon) {
        this.faviconPreview = this.getMediaUrl(data.favicon);
      }
      console.log(this.faviconPreview);
      this.cd.detectChanges();
    });
  }
  getMediaUrl(path: string | null): string | null {
    if (!path) return null;

    const cleanPath = path.replace(/^\/?media\//, '/media/');

    return `${environment.apiUrl}${cleanPath}`;
  }
  onFileChange(event: any, type: string) {
    const file = event.target.files[0];
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    const maxSize = 2 * 1024 * 1024;
    if (file.size > maxSize) {
      this.toastr.error('File size should not exceed 2MB');
      event.target.value = '';
      return;
    }
    if (type === 'logo') {
      if (!allowedTypes.includes(file.type)) {
        this.toastr.error('Only PNG, Webp and JPG files are allowed');
        event.target.value = '';
        return;
      }
      this.logoFile = file;
      this.logoPreview = URL.createObjectURL(file);
    }

    if (type === 'favicon') {
      this.faviconFile = file;
      this.faviconPreview = URL.createObjectURL(file);
    }
  }
  validationPatterns = {
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    phone: /^[0-9]{10,15}$/,
    name: /^[a-zA-Z\s]{2,50}$/
  };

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
    return (
      !!this.formData.name &&
      // !!this.formData.tenant_id &&
      !!this.formData.company_type?.trim() &&
      !!this.formData.address?.trim() &&
      !!this.formData.code?.trim() &&
      this.validateEmail() &&
      this.validatePhone()
    );
  }

  saveCompany() {
    this.formSubmitted = true;

    if (!this.isFormValid()) {
      const firstError = document.querySelector('.is-invalid');
      if (firstError) {
        firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      return;
    }

    const payloadData = { ...this.formData };

    // trim safe fields
    Object.keys(payloadData).forEach((key) => {
      if (typeof payloadData[key] === 'string') {
        payloadData[key] = payloadData[key].trim();
      }
    });

    const payload = new FormData();

    Object.entries(payloadData).forEach(([key, value]) => {
      if (value !== null && value !== undefined && key !== 'logo' && key !== 'favicon') {
        payload.append(key, value as any);
      }
    });

    if (this.logoFile) payload.append('logo', this.logoFile);
    if (this.faviconFile) payload.append('favicon', this.faviconFile);

    if (this.isEditMode) {
      this.updateCompany(payload);
    } else {
      this.createCompany(payload);
    }
  }

  resetForm() {
    this.formSubmitted = false;

    this.formData = {
      name: '',
      // tenant_id: '',
      company_type: '',
      address: '',
      email: '',
      website: '',
      registration_number: '',
      code: '',
      phone: '',
      tax_id: ''
    };

    this.logoFile = null;
    this.faviconFile = null;
    this.logoPreview = null;
    this.faviconPreview = null;
  }

  createCompany(payload: FormData) {
    this.companyService.createCompany(payload).subscribe({
      next: () => {
        this.toastr.success('Company created successfully');
        this.goToList();
      },
      error: (error) => {
        const msg = error?.error?.error || '';

        if (msg.includes('email')) {
          this.toastr.error('Email already exists');
        } else if (msg.includes('username')) {
          this.toastr.error('Username already exists');
        } else {
          this.toastr.error('Error creating company');
        }
      }
    });
  }

  updateCompany(payload: FormData) {
    this.companyService.updateCompany(this.companyId, payload).subscribe({
      next: () => {
        this.toastr.success('Company updated successfully');
        this.goToList();
      },
      error: (error) => {
        console.error(error);
        this.toastr.error('Error updating company');
      }
    });
  }

  goToList() {
    this.router.navigate(['/admin/company/list']);
  }

  ngOnDestroy() {
    if (this.logoPreview) URL.revokeObjectURL(this.logoPreview);
    if (this.faviconPreview) URL.revokeObjectURL(this.faviconPreview);
  }
}
