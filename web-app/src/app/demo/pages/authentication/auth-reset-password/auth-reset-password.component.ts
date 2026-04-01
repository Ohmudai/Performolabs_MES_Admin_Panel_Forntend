// angular import
import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { email, Field, form, required } from '@angular/forms/signals';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { AuthenticationService } from 'src/app/theme/shared/service/authentication.service';

@Component({
  selector: 'app-auth-reset-password',
  imports: [CommonModule, RouterModule, SharedModule, Field],
  templateUrl: './auth-reset-password.component.html',
  styleUrls: ['./auth-reset-password.component.scss']
})
export class AuthResetPasswordComponent {
  authenticationService = inject(AuthenticationService);
  private cd = inject(ChangeDetectorRef);

  submitted = signal(false);
  error = signal('');

  forgotModel = signal<{ email: string }>({
    email: ''
  });

  forgotForm = form(this.forgotModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Enter a valid email address' });
  });

  onSubmit(event: Event) {
    this.submitted.set(true);
    this.error.set('');
    event.preventDefault();
    const credentials = this.forgotModel();
    this.cd.detectChanges();
  }
}
