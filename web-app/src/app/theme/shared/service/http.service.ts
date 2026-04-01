import { Injectable, NgZone } from '@angular/core';
import { Observable, catchError, finalize, throwError, filter, map, tap } from 'rxjs';
import { environment } from '.././../../../environments/environment';
import { HttpClient, HttpHeaders, HttpEventType, HttpEvent } from '@angular/common/http';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NavCollapseComponent } from '../../layout/admin/navigation/nav-content/nav-collapse/nav-collapse.component';
import { columnDropStylePlain } from 'ag-grid-community';

@Injectable({
  providedIn: 'root'
})
export class HttpService {
  constructor(
    private httpClient: HttpClient,
    private toastr: ToastrService,
    private router: Router,
    private ngZone: NgZone
  ) {}

  postData(post_url: string, post_data: any): Observable<any> {
    const url = `${environment.apiUrl}/${post_url}`;

    // Create headers
    let headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    // Add Authorization token if exists
    const token = localStorage.getItem('token');
    if (token) {
      headers = headers.set('Authorization', `Bearer ${token}`);
    }

    // Make POST request with JSON body
    return this.httpClient.post<any>(url, post_data, { headers, observe: 'events', reportProgress: true }).pipe(
      filter((event) => event.type === HttpEventType.Response),
      map((event: any) => event.body),
      tap((response) => {
        // Handle toast messages
        if (response.toast === 'true' && response.message) {
          switch (response.type) {
            case 'success':
              this.toastr.success(response.message, 'Success');
              break;
            case 'error':
              this.toastr.error(response.message, 'Error');
              break;
            case 'info':
              this.toastr.info(response.message, 'Info');
              break;
            default:
              this.toastr.warning(response.message, 'Warning');
          }
        }
      }),
      catchError((error) => throwError(() => error))
    );
  }

  putData(put_url: string, put_data: any): Observable<any> {
    const url = `${environment.apiUrl}/${put_url}`;

    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.httpClient.put<any>(url, put_data, { headers: headers, observe: 'events', reportProgress: true }).pipe(
      filter((event) => event.type === HttpEventType.Response),
      map((event: any) => event.body),
      tap((response) => {
        if (response.toast === 'true' && response.message) {
          if (response.type === 'success') {
            this.toastr.success(response.message, 'Success');
          } else if (response.type === 'error') {
            this.toastr.error(response.message, 'Error');
          } else if (response.type === 'info') {
            this.toastr.info(response.message, 'Info');
          } else {
            this.toastr.warning(response.message, 'Warning');
          }
        }
      }),
      catchError((error) => {
        return throwError(() => error);
      }),
      finalize(() => {})
    );
  }

  getData(get_url: String) {
    // this.LoaderService.startLoading();
    const httpGetOptions = {
      headers: new HttpHeaders(),
      withCredentials: true
    };

    let gettingUrl = environment.apiUrl + '/' + get_url.toString();

    return new Observable((observer) => {
      this.httpClient.get<any>(gettingUrl).subscribe(
        (e) => {
          // Handle both wrapped response (e.body) and direct JSON response
          const response = e.body || e;

          if (response) {
            if (response.toast == 'true' && response.msg !== '') {
              alert(response.msg);
            }

            this.ngZone.run(() => {
              observer.next(response);
              observer.complete();
            });
            // this.LoaderService.stopLoading();
          }
        },
        (error) => {
          this.ngZone.run(() => {
            observer.error(error);
            observer.complete();
          });
        }
      );
    });
  }

  downloadExcel(inc_url: any): Observable<Blob> {
    const url = `${environment.apiUrl}/${inc_url}`;
    // Make the HTTP GET request to the PHP script
    return this.httpClient.get(url, { responseType: 'blob' });
  }
}
