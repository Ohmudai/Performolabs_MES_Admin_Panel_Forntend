import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

import { CardComponent } from 'src/app/theme/shared/components/card/card.component';
import { ExportService } from '../../../theme/shared/service/export';
import { CommonService } from '../../../theme/shared/service/common-service';

interface Tenant {
  id: number;
  name: string;
}

@Component({
  selector: 'app-company-export',
  standalone: true,
  imports: [CommonModule, CardComponent, FormsModule],
  templateUrl: './company-export.html',
  styleUrl: './company-export.scss'
})
export class CompanyExportComponent implements OnInit {

  selectedTenant: number | null = null;
  tenants: Tenant[] = [];
  loading = false;

  private jobInterval: any = null;

  constructor(
    private exportService: ExportService,
    private commonService: CommonService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.getTenants();
  }

  getTenants(): void {
    this.commonService.getTenants().subscribe({
      next: (response: any) => {
        this.tenants = response?.data ?? response ?? [];
      },
      error: () => {
        this.toastr.error('Failed to load tenants', 'Error');
      }
    });
  }
  exportData(): void {

    if (!this.selectedTenant) {
      this.toastr.warning('Please select a tenant', 'Warning');
      return;
    }

    this.loading = true;

    this.exportService
      .exportCompanyData(this.selectedTenant)
      .pipe(finalize(() => (this.loading = false)))
      .subscribe({
        next: (res: any) => {

          this.toastr.success('Export started', 'Success');

          const jobId = res.job_id;

          this.checkJobStatus(jobId);
        },
        error: (error) => {
          console.error(error);
          this.toastr.error('Export failed. Try again', 'Error');
        }
      });
  }
  checkJobStatus(jobId: number) {

    if (this.jobInterval) {
      clearInterval(this.jobInterval);
    }

    this.jobInterval = setInterval(() => {

      this.exportService.getJobStatus(jobId).subscribe({
        next: (res: any) => {

          if (res.status === 'DONE' && res.file_url) {

            clearInterval(this.jobInterval);
            this.jobInterval = null;

            this.downloadFile(res.file_url);

            this.toastr.success('Backup ready for download', 'Success');
          }

          if (res.status === 'FAILED') {

            clearInterval(this.jobInterval);
            this.jobInterval = null;

            this.toastr.error('Export failed', 'Error');
          }
        },
        error: (err) => {
          console.error('Status check failed', err);
        }
      });

    }, 3000);
  }

  downloadFile(fileUrl: string) {

    const a = document.createElement('a');
    a.href = fileUrl;
    a.target = '_self';
    a.rel = 'noopener';

    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}