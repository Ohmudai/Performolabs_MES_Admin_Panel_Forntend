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

interface ApiResponse {
  status: string;
  data: User[];
}

@Injectable({
  providedIn: 'root',
})
export class UserList {
  private apiUrl = `${environment.apiUrl}/api/admin/client-user-list/`;

  constructor(private http: HttpClient) {}

  getUsers(): Observable<User[]> {
    const token = localStorage.getItem('token');
    const headers = new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
    return this.http.get<ApiResponse>(this.apiUrl,{headers}).pipe(
      map(response => response.data) 
    );
  }
}