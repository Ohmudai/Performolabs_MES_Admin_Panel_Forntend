import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { FormsModule } from '@angular/forms';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { Router, ActivatedRoute } from '@angular/router';
import { ClientUserService } from 'src/app/theme/shared/service/client-user';
import { AdminUserService } from 'src/app/theme/shared/service/admin-user-services';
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
  showpassword:boolean=false
  showConfirmpassword:boolean=false

  formData: any = {
    username: '',
    email: '',
    password: '',
    confirm_password:'',
    first_name: '',
    last_name: '',
    phone: '',
    is_active: 1,
   
  };

 
  statusList = [
    { name: 'Active', value: 1 },
    { name: 'Inactive', value: 0 }
  ];

  // Validation patterns
  validationPatterns = {
    // username: /^[a-zA-Z0-9_]{3,50}$/,
    email: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
    phone: /^[0-9]{10,12}$/,
    name: /^[a-zA-Z\s]{2,50}$/
  };

  constructor(
    private router: Router,
    private route: ActivatedRoute,
    private clientUserService: ClientUserService,
    private adminUserService: AdminUserService,
    private commonService: CommonService,
    private cd: ChangeDetectorRef,
    private toastr: ToastrService
  ) {}

  ngOnInit() {
  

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
 
 
 
 

 

  loadUserData() {
    this.adminUserService.getUserById(this.userId).subscribe((res: any) => {
      const userData = res.data || res;
      console.log("the user data is ", userData);
      setTimeout(() => {
        this.formData = {
          ...userData,
          password: '',
          username: userData.username,
          email: userData.email,
          first_name: userData.first_name,
          last_name: userData.last_name ,
          phone: userData.phone ,
          is_active:  userData.is_active ? 1 : 0,
        };
        this.cd.detectChanges();
      
      });
    });
  }

  // Validation methods
  isFieldInvalid(fieldName: string): boolean {
    return this.formSubmitted && !this.formData[fieldName];
  }

  validateUsername(): boolean {
    if (!this.formData.username) 
      return false;
    return true
   
  }

  validateEmail(): boolean {
    // if (!this.formData.email) return false;
     if (!this.formData.email) return true;
    return this.validationPatterns.email.test(this.formData.email);
  }

  validatePassword(): boolean {
    if (this.isEditMode && !this.formData.password) return true;
    if (!this.formData.password) return false;
    return this.validationPatterns.password.test(this.formData.password);
  }

  validatePhone(): boolean {
    if (!this.formData.phone) return true;
    return this.validationPatterns.phone.test(this.formData.phone);
  }

  validateFirstName(): boolean {
    if (!this.formData.first_name) return false;
    return this.validationPatterns.name.test(this.formData.first_name);
  }

  validateLastName(): boolean {
    if (!this.formData.last_name) return false;
    return this.validationPatterns.name.test(this.formData.last_name);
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
    if (!this.validateEmail()) return false;
    if (!this.isEditMode && (!this.formData.password || !this.validatePassword())) return false;

    // Check optional fields if they have values
    if (this.formData.phone && !this.validatePhone()) return false;
    if (this.formData.first_name && !this.validateFirstName()) return false;
    if (this.formData.last_name && !this.validateLastName()) return false;

    return true;
  }

  saveUser() {
    this.formSubmitted = true;
    console.log("the form data is ", this.formData)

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
    if (cleanData.phone) cleanData.phone = cleanData.phone.trim();
 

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
      phone: '',
      is_active: 1,
    };
  }

  createUser(cleanData: any) {
    this.adminUserService.createUser(cleanData).subscribe({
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
    this.adminUserService.updateUser(this.userId, cleanData).subscribe({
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
    this.router.navigate(['/admin/admin_users/list']);
  }


   updateUsername() {
  const first = (this.formData.first_name || '').trim();
  const last = (this.formData.last_name || '').trim();

  this.formData.username = [first, last]
    .filter(Boolean)
    .join('.')
    .toLowerCase();
}

generatePassword(length: number = 12): string {

  const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const lower = 'abcdefghijklmnopqrstuvwxyz';
  const numbers = '0123456789';

  // ONLY allowed special chars from regex
  const special = '@$!%*?&';

  const allChars = upper + lower + numbers + special;

  // Ensure at least one from each category
  let passwordArray = [
    upper[Math.floor(Math.random() * upper.length)],
    lower[Math.floor(Math.random() * lower.length)],
    numbers[Math.floor(Math.random() * numbers.length)],
    special[Math.floor(Math.random() * special.length)]
  ];

  // Fill remaining length
  for (let i = passwordArray.length; i < length; i++) {
    passwordArray.push(
      allChars[Math.floor(Math.random() * allChars.length)]
    );
  }

  // Shuffle properly
  for (let i = passwordArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [passwordArray[i], passwordArray[j]] = [passwordArray[j], passwordArray[i]];
  }

  return passwordArray.join('');
}

togglePasswordVisibility(){
  this.showpassword=!this.showpassword
  this.cd.detectChanges();
}
toggleConfirmPasswordVisibility(){
  this.showConfirmpassword=!this.showConfirmpassword
  this.cd.detectChanges();

}
toggleAutoGeneratePassword(event:any) {
  console.log("generating")
  if (event.target.checked) {
    this.formData.password = this.generatePassword();
    this.formData.confirm_password=this.formData.password
    if(this.formData.password===this.formData.confirm_password){
      console.log("password matched");
    // }
    
  } else {
    this.formData.password = '';
    this.formData.confirm_password = '';
  }
}
}
passwordsMatch(): boolean {
    if (this.isEditMode && !this.formData.password) return true;
    return this.formData.password === this.formData.confirm_password;
  }

getFormErrors(): string[] {
    const errors: string[] = [];
    if (!this.formData.username || !this.formData.username.trim()) {
      errors.push('Username is required');
    }
    if (!this.formData.first_name || !this.formData.first_name.trim()) {
      errors.push('First Name is required');
    }
    if (!this.formData.last_name || !this.formData.last_name.trim()) {
      errors.push('Last Name is required');
    }

  
    if (!this.validatePhone()) {
      errors.push('Invalid Phone Number');
    }

    if (!this.validatePassword()) {
      errors.push('Password must be strong (min 8 chars, 1 uppercase, 1 number, 1 special char)');
    }

    if (!this.passwordsMatch()) {
      errors.push('Passwords do not match');
    }

    return errors;
  }
}
