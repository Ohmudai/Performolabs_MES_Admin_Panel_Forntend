import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface ActivityLog {
  id: string;
  log_type: string;
  user: string;
  module: string;
  action: string;
  description: string;
  ip_address: string;
  created_at: string;
}

export interface ApiListResponse {
  status: string;
  data: ActivityLog[];
}

@Injectable({
  providedIn: 'root'
})
export class UserActivityLogService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');

    return new HttpHeaders({
      Authorization: `Bearer ${token}`
    });
  }

 // fetch user activity log
  getActivityLogs(): Observable<ActivityLog[]> {
    return this.http
      .get<ApiListResponse>(
        `${this.baseUrl}/mainatanance-login-activitylog/`,
        {
          headers: this.getHeaders()
        }
      )
      .pipe(
        map((response) => response.data)
      );
  }
}