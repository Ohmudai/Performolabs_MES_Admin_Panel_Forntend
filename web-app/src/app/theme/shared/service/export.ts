import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ExportService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  exportCompanyData(tenantId: number) {
    return this.http.post<any>(
      `${this.baseUrl}/export/${tenantId}/`,
      {}
    );
  }
  getJobStatus(jobId: number) {
    return this.http.get(`${this.baseUrl}/export/status/${jobId}`);
  }
}
