import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface User {
  admin_user_id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  is_active: boolean;
  role_id: number;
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
export class AdminUserService {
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
      .get<ApiListResponse>(`${this.baseUrl}/user/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get user by id api
  getUserById(id: any): Observable<User> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/user/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Add admin user api
  createUser(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/user/`, payload, { headers: this.getHeaders() });
  }

  // Update user api
  updateUser(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/user/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete user api
  deleteUser(ids: any): Observable<any> {
    return this.http.delete(`${this.baseUrl}/user/`, { headers: this.getHeaders(), body: { ids } });
  }



}
