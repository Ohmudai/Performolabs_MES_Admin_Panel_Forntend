import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from 'src/environments/environment';

export interface TermsAndConditions {
  id: number;
  terms_type: string;
  title: string;
  content :string;
  version: number;
 
}

interface ApiListResponse {
  status: string;
  data: TermsAndConditions[];
}

interface ApiSingleResponse {
  status: string;
  data: TermsAndConditions;
}

@Injectable({
  providedIn: 'root'
})
export class TermsAndConditionsService {
  private baseUrl = `${environment.apiUrl}/api/admin`;

  constructor(private http: HttpClient) {}

  // Common token header
  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      Authorization: `Bearer ${token}`,
      
    });
  }

  // Fetch all terms and conditions  list
  getTermsAndConditions(): Observable<TermsAndConditions[]> {
    return this.http
      .get<ApiListResponse>(`${this.baseUrl}/terms-and-conditions/`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Get terms and conditions by id api
  getTermsAndConditionsById(id: any): Observable<TermsAndConditions> {
    return this.http
      .get<ApiSingleResponse>(`${this.baseUrl}/terms-and-conditions/${id}`, {
        headers: this.getHeaders()
      })
      .pipe(map((res) => res.data));
  }

  // Add terms and conditions api
  createTermsAndConditions(payload: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/terms-and-conditions/`, payload, { headers: this.getHeaders() });
  }

  // Update terms and conditions api
  updateTermsAndConditions(id: any, payload: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/terms-and-conditions/${id}/`, payload, { headers: this.getHeaders() });
  }

  // Delete terms and conditions api
  deleteTermsAndConditions(ids: any[]): Observable<any> {
    return this.http.delete(`${this.baseUrl}/terms-and-conditions/`, { 
      headers: this.getHeaders(),
      body: { ids }
    });
  }

 
}
