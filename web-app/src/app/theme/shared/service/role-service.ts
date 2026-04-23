import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';
 export interface Persmission{
  all_access?: boolean;
  manage_users?: boolean;
  read_only?: boolean;
  
 }

export interface Role {
  id: number;
  name: string;
  tenant_id: number;
  permissions: Persmission;

}

interface ApiListResponse {
  status: string;
  data: Role[];
}

interface ApiSingleResponse {
  status: string;
  data: Role;
}

@Injectable({
  providedIn: 'root'
})
export class RoleService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  // Common token header
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      
    });
  }

  // Fetch all Roles list
  getRoles(): Observable<Role[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/roles/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get company by id api
  getCompanyById(id: any): Observable<Role> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/companies/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Add company api
  createRoles(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/roles/`, payload, { headers: this.getHeaders() });
  }

  // Update company api
  updateCompany(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/companies/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete company api
  deleteRole(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/roles/${id}/`, { headers: this.getHeaders() });
  }

 
}
