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
  imports: [CommonModule, CardComponent,FormsModule],
  templateUrl: './company-export.html',
  styleUrl: './company-export.scss'
})
export class CompanyExportComponent implements OnInit {
  selectedTenant: number | null = null;
  tenants: Tenant[] = [];
  loading = false;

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
        next: (blob: Blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
          a.download = `tenant_${this.selectedTenant}_backup_${timestamp}.sql`;
          a.click();
          window.URL.revokeObjectURL(url);
          this.toastr.success('Backup downloaded successfully', 'Success');
        },
        error: (error) => {
          console.error(error);
          this.toastr.error('Export failed. Try again', 'Error');
        }
      });
  }
}
