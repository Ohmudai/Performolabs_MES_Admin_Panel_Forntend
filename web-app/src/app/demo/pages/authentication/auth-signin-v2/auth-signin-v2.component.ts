import { Component, signal, inject, ChangeDetectorRef, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Router, ActivatedRoute } from '@angular/router';
import { form, Field } from '@angular/forms/signals';

import { FormBuilder, FormGroup, Validators, FormsModule, ReactiveFormsModule, NgControl, AbstractControl, ValidationErrors } from '@angular/forms';

import { SharedModule } from 'src/app/theme/shared/shared.module';
import { AuthenticationService } from 'src/app/theme/shared/service/authentication.service';
import { DASHBOARD_PATH } from 'src/app/app-config';

interface Roles {
  name: string;
  email: string;
  password: string;
  role: string;
}

interface LoginData {
  identifier: string;
  password: string;
}

@Component({
  selector: 'app-auth-signin-v2',
  imports: [CommonModule, SharedModule, RouterModule],
  templateUrl: './auth-signin-v2.component.html',
  styleUrls: ['./auth-signin-v2.component.scss']
})
export class AuthSigninV2Component implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  authenticationService = inject(AuthenticationService);
  private cd = inject(ChangeDetectorRef);

  showPassword = false;
  submitted = false;
  error = '';
  loading = false;
  returnUrl!: string;

  // Roles and selection logic unchanged here...
  roles: Roles[] = [
    { name: 'Admin', email: 'admin@gmail.com', password: 'Admin@123', role: 'Admin' },
    { name: 'User', email: 'user@gmail.com', password: 'User@123', role: 'User' }
  ];

  selectedRole = this.roles[0];

  onSelectRole(role: (typeof this.roles)[0]) {
    this.selectedRole = role;
    // Update loginForm signal values when role changes
    // this.loginData.set({ email: role.email, password: role.password });
  }

  constructor(private formBuilder: FormBuilder) {
    // Redirect if already logged in
    if (window.location.pathname !== '/auth/login') {
      if (this.authenticationService.currentUserValue) {
        this.router.navigate([DASHBOARD_PATH]);
      }
    }
  }

  ngOnInit() {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/';

    this.loginForm = this.formBuilder.group({
      identifier: ['', [Validators.required, this.identifierValidator]],
      password: ['', [Validators.required, Validators.pattern(/^(?=.*[0-9])(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9])(?!.* ).{6,16}$/)]]
    });
  }

  public loginForm!: FormGroup;


   identifierValidator(control: AbstractControl): ValidationErrors | null {
    
    const value = control.value;

    if (!value) return null;

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10,12}$/;
    const usernameRegex = /^[a-zA-Z0-9_.-]{3,30}$/;

    if (emailRegex.test(value)  ) {
      console.log('Email is valid');
      return null;
    }
    if(phoneRegex.test(value) ){
      console.log('Phone number is valid');
      return null;
    }
    if(usernameRegex.test(value)){
      console.log('Username is valid');
      return null;
    }

    return { invalidIdentifier: true };
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }
  // Helper to check form validity (both fields required)

  onSubmit() {
    this.submitted = true;

    this.loading = true;
    this.error = '';

    this.authenticationService.login(this.loginForm.value.identifier, this.loginForm.value.password).subscribe({
      next: () => {
        this.router.navigate([DASHBOARD_PATH]);
      },
      error: (error) => {
        this.error = error;
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

  socialMedia = [
    { name: 'Google', logo: 'google.svg' },
    { name: 'Twitter', logo: 'twitter.svg' },
    { name: 'Facebook', logo: 'facebook.svg' }
  ];
}
