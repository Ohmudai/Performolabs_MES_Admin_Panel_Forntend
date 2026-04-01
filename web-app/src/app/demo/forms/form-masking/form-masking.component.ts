// angular import
import { Component } from '@angular/core';

import { SharedModule } from 'src/app/theme/shared/shared.module';

// third party
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask';

@Component({
  selector: 'app-form-masking',
  imports: [SharedModule, NgxMaskDirective],
  templateUrl: './form-masking.component.html',
  styleUrls: ['./form-masking.component.scss'],
  providers: [provideNgxMask()]
})
export class FormMaskingComponent {}
