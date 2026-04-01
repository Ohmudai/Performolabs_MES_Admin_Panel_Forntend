// angular import
import { Component } from '@angular/core';
import { CdkStepperModule } from '@angular/cdk/stepper';

// project import
import { SharedModule } from 'src/app/theme/shared/shared.module';
import { PaymentDetailsComponent } from './payment-details/payment-details.component';

@Component({
  selector: 'app-setting-payment',
  imports: [SharedModule, PaymentDetailsComponent, CdkStepperModule],
  templateUrl: './setting-payment.component.html',
  styleUrl: './setting-payment.component.scss'
})
export class SettingPaymentComponent {}
