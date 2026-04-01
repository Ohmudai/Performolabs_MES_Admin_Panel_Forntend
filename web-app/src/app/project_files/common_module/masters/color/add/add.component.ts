import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

import { SharedModule } from 'src/app/theme/shared/shared.module';
import { TextboxComponent } from 'src/app/form_components/text-box/text.component';
import { SelectBoxComponent } from 'src/app/form_components/select-box/select.component';
import { HttpService } from './../../../../../theme/shared/service/http.service';

@Component({
  selector: 'app-add-color',
  standalone: true,
  imports: [
    SharedModule,
    FormsModule,
    TextboxComponent,
    SelectBoxComponent
  ],
  templateUrl: './add.component.html',
  styleUrls: ['./add.component.scss']
})
export class AddColorComponent implements OnInit {

  colorData: any = {
    name: '',
    status: true,
    created_by: 'admin',
    updated_by: 'admin'
  };

  statusOptions = [
    { name: 'Enabled', value: true },
    { name: 'Disabled', value: false }
  ];

  isLoading: boolean = false;

  constructor(
    private router: Router,
    private cd: ChangeDetectorRef,
    private HttpService: HttpService
  ) {}

  ngOnInit() {
    this.cd.detectChanges();
  }

  goToList() {
    this.router.navigate(['/com_md/masters/color/list']);
  }

  // Form validation
  get isFormValid(): boolean {
    const d = this.colorData;

    return !!(
      d.name?.trim()
    );
  }

  save() {
    if (!this.isFormValid) {
      alert('Please enter color name.');
      return;
    }

    this.isLoading = true;

    // Convert status if string
    if (typeof this.colorData.status === 'string') {
      this.colorData.status =
        this.colorData.status === 'true' || this.colorData.status === '1';
    }

    this.HttpService.postData('api/color/', this.colorData).subscribe(
      (response: any) => {
        this.isLoading = false;

        if (response.status) {
          alert('Color saved successfully!');
          this.router.navigate(['/com_md/masters/color/list']);
        } else {
          alert(response.message || 'Failed to save color');
        }

        this.cd.detectChanges();
      },
      (error: any) => {
        this.isLoading = false;

        if (error.error && error.error.message) {
          alert(error.error.message);
        } else if (error.message) {
          alert(error.message);
        } else {
          alert('Error saving color. Please try again.');
        }

        this.cd.detectChanges();
      }
    );
  }
}