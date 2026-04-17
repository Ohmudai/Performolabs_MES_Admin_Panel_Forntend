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
  role_id: number;
  role__name: string;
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
export class ClientUserService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  // Common token header
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      
    });
  }

  // FEtch all user list
  getUsers(): Observable<User[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/client-user-list/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get user by id api
  getUserById(id: any): Observable<User> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/client-user/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Add user api
  createUser(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/client-user/`, payload, { headers: this.getHeaders() });
  }

  // Update user api
  updateUser(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/client-user/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete user api
  deleteUser(id: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/client-user/${id}/`, { headers: this.getHeaders() });
  }

  bulkuserDelete(user_ids: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/normal-user/bulk-delete/`, { headers: this.getHeaders(), body: { user_ids } });
}

 //bulk upload user api
  bulkUploadCompanies(file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post(`${this.baseUrl}/client-user/bulk-upload/`, formData, { headers: this.getHeaders() });
  }
}
