// angular import
import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { email, Field, form, required } from '@angular/forms/signals';
import { ResetEmailSend } from 'src/app/theme/shared/service/reset-email-send.service';
// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { AuthenticationService } from 'src/app/theme/shared/service/authentication.service';
import { ToastrService } from 'ngx-toastr';
import { ResetPasswordService } from 'src/app/theme/shared/service/reset-password.service';
@Component({
  selector: 'app-auth-reset-password-v2',
  imports: [CommonModule, RouterModule, SharedModule, Field],
  templateUrl: './auth-reset-password-v2.component.html',
  styleUrls: ['./auth-reset-password-v2.component.scss']
})
export class AuthResetPasswordV2Component {
  authenticationService = inject(AuthenticationService);
  private cd = inject(ChangeDetectorRef);
private sendEmail = inject(ResetEmailSend);
private toastr = inject(ToastrService);
private resetService = inject(ResetPasswordService);
  submitted = signal(false);
  error = signal('');
  loading = signal(false);  

  forgotModel = signal<{ email: string }>({
    email: ''
  });

  forgotForm = form(this.forgotModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Enter a valid email address' });
  });

  async onSubmit(event: Event) {
    event.preventDefault();
    this.submitted.set(true);
    this.error.set('');
    this.loading.set(true);

    const email = this.forgotModel().email;
      //For dummy email sending
    // try {
    //   await this.sendEmail.sendForgotPasswordEmail(email);

   
    //   this.toastr.success("The email has be sent. Please check")

    //   // Clear the field
    //   this.forgotModel.set({ email: '' });
    //   this.submitted.set(false);

    // } catch (err) {
    //   this.error.set('Failed to send email. Try again.');
    // }

    // For post request to the api
    if(!this.forgotForm.email().invalid()){
      this.resetService.sendResetEmail(email).subscribe({
        next:(response)=>{
          
            this.toastr.success(response.message);
            this.loading.set(false);
          this.forgotModel.set({email:""})
          this.submitted.set(false);
        },
        error:(err)=>{
            this.toastr.error(err.error.message );
        }
      })
    }
  }
}
