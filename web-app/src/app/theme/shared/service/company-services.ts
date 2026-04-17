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
export class CompanyService {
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
  getCompanies(): Observable<Company[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/companies/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get company by id api
  getCompanyById(id: any): Observable<Company> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/companies/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Add company api
  createCompany(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/companies/`, payload, { headers: this.getHeaders() });
  }

  // Update company api
  updateCompany(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/companies/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete company api
  deleteCompany(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/companies/${id}/`, { headers: this.getHeaders() });
  }

 
}
