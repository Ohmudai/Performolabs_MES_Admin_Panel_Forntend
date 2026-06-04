import { Component, OnInit, OnDestroy, NgZone, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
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
export class CompanyExportComponent implements OnInit, OnDestroy {
  companies: any[] = [];
  selectedTenant: number | null = null;
  tenants: Tenant[] = [];
  loading = false;

  private jobInterval: any = null;

  constructor(
    private exportService: ExportService,
    private commonService: CommonService,
    private toastr: ToastrService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.getTenants();
  }

  ngOnDestroy(): void {
    this.clearJobInterval();
  }

  getTenants(): void {
    this.loading = true;
    
    this.ngZone.runOutsideAngular(() => {
      this.commonService.getTenants().subscribe({
        next: (response: any) => {
          this.ngZone.run(() => {
            this.tenants = response?.data ?? response ?? [];
            this.loading = false;
            this.cdr.detectChanges(); 
          });
        },
        error: () => {
          this.ngZone.run(() => {
            this.loading = false;
            this.toastr.error('Failed to load tenants', 'Error');
            this.cdr.detectChanges();
          });
        }
      });
    });
  }

  exportData(): void {
    if (this.selectedTenant === null) {
      this.toastr.warning('Please select a tenant', 'Warning');
      return;
    }

    this.loading = true;
    const currentTenant = this.selectedTenant;

    this.ngZone.runOutsideAngular(() => {
      this.exportService
        .exportCompanyData(currentTenant)
        .subscribe({
          next: (res: any) => {
            this.ngZone.run(() => {
              this.toastr.success('Export started', 'Success');
            });
            const jobId = res?.job_id;
            if (jobId) {
              this.checkJobStatus(jobId);
            } else {
              this.ngZone.run(() => {
                this.loading = false;
                this.toastr.error('No Job ID received', 'Error');
                this.cdr.detectChanges();
              });
            }
          },
          error: (error) => {
            this.ngZone.run(() => {
              this.loading = false;
              this.toastr.error('Export failed. Try again', 'Error');
              this.cdr.detectChanges();
            });
            console.error(error);
          }
        });
    });
  }

  checkJobStatus(jobId: number): void {
    this.clearJobInterval();

    this.ngZone.runOutsideAngular(() => {
      this.jobInterval = setInterval(() => {
        this.exportService.getJobStatus(jobId).subscribe({
          next: (res: any) => {
            if (res.status === 'DONE' && res.file_url) {
              this.clearJobInterval();
              this.ngZone.run(() => {
                this.loading = false;
                this.downloadFile(res.file_url);
                this.toastr.success('Backup ready for download', 'Success');
                this.cdr.detectChanges();
              });
            }

            if (res.status === 'FAILED') {
              this.clearJobInterval();
              this.ngZone.run(() => {
                this.loading = false;
                this.toastr.error('Export failed', 'Error');
                this.cdr.detectChanges();
              });
            }
          },
          error: (err) => {
            console.error('Status check failed', err);
          }
        });
      }, 3000);
    });
  }

  private clearJobInterval(): void {
    if (this.jobInterval) {
      clearInterval(this.jobInterval);
      this.jobInterval = null;
    }
  }

  downloadFile(fileUrl: string): void {
    const a = document.createElement('a');
    a.href = fileUrl;
    a.target = '_self';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }
}
