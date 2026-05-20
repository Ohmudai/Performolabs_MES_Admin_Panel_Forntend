import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface Department {
  id: number;
  name: string;
  description: string;
  cost_CENTER_CODE :string;
  tenant: number;
  company: number;
  manager:string | null;
  created_at: string;
  updated_at: string | null;
  deleted_at: string | null;
  is_active: boolean;
  code: string;
}

interface ApiListResponse {
  status: string;
  data: Department[];
}

interface ApiSingleResponse {
  status: string;
  data: Department;
}

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  // Common token header
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      
    });
  }

  // Fetch all department list
  getDepartments(): Observable<Department[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/departments/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get department by id api
  getDepartmentById(id: any): Observable<Department> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/departments/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Add department api
  createDepartment(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/departments/`, payload, { headers: this.getHeaders() });
  }

  // Update department api
  updateDepartment(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/departments/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete department api
  deleteDepartment(ids: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/departments/`, { headers: this.getHeaders(), body: { department_ids: ids } });
  }

 
}
