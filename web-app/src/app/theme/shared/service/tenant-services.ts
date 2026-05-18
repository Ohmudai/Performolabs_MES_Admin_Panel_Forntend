import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Company {
  id: number;
  name: string;
  company_type: string;
  address: string;
  email: string;
  website: string;
  registration_number: string;
  code: string;
  phone: string;
  tax_id: string;
  tenant_id: number;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
}

interface ApiListResponse {
  status: string;
  data: Company[];
}

interface ApiSingleResponse {
  status: string;
  data: Company;
}

@Injectable({
  providedIn: 'root'
})
export class TenantService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  // Common token header
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      
    });
  }

  // Fetch all Company list
  getTenants(): Observable<Company[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/tenants/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get tenant by id api
  getTenantById(id: any): Observable<Company> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/tenants/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }
 

  // Add tenant api
  createTenant(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/tenants/`, payload, { headers: this.getHeaders() });
  }

  // Update company api
  updateTenant(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/tenants/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete tenant api
  deleteTenant(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/tenants/${id}/`, { headers: this.getHeaders() });
  }
   // Get role by id api
  getRolesById(id: any): Observable<Company> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/roles/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }
  // Update role api
  updateRole(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/roles/${id}/`, payload, { headers: this.getHeaders() });
  }
 
}
