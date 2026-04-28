import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';
export interface User {
  user_id: number;
  username: string;
  tenant_id: number | null;
  email: string;
  first_name: string;
  last_name: string;
  phone_number: string;
  designation: string | null;
}

interface ApiListResponse {
  status: string;
  data: User[];
}

interface ApiSingleResponse {
  status: string;
  data: User;
}

@Injectable({
  providedIn: 'root'
})
export class CommonService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  // Common token header
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

  getTenants(): Observable<any[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/tenants/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  getCompanies(tenantId?: number): Observable<any[]> {
    let params: any = {};

    if (tenantId) {
      params.tenant_id = tenantId;
    }

    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/companies/`, {
        headers: this.getHeaders(),
        params
      })
      .pipe(map((res) => res.data));
  }
  getCompaniesById(companyId: any): Observable<any[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/companies/${companyId}/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }


  getDepartments(companyId?: number): Observable<any[]> {
    let params: any = {};

    if (companyId) {
      params.company_id = companyId;
    }

    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/departments/`, {
        headers: this.getHeaders(),
        params
      })
      .pipe(map((res) => res.data));
  }
  getRoles(): Observable<any[]> {
    // return this.http.get<any[]>('/api/admin/roles/');
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/roles/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }
}
