import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from 'src/environments/environment';
@Injectable({
  providedIn: 'root',
})
export class ResetPasswordService {
  private http = inject(HttpClient);
  private headers = new HttpHeaders({
    'Content-Type':"application/json"
  })

  private apiUrl = environment.apiUrl;

  sendResetEmail(email:string):Observable<any>{

    return this.http.post(`${this.apiUrl}/api/user/forgetpassword/`,{email},{headers:this.headers})

  }
}
