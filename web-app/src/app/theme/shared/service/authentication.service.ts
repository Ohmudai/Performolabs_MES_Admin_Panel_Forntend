import { Injectable, signal, inject, OnDestroy, NgZone } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, of, throwError } from 'rxjs';
import { tap, catchError, switchMap } from 'rxjs/operators';
import { ToastrService } from 'ngx-toastr';

import { environment } from 'src/environments/environment';
import { User } from '../_helpers/user';

@Injectable({ providedIn: 'root' })
export class AuthenticationService implements OnDestroy {
  private router = inject(Router);
  private http = inject(HttpClient);
  private ngZone = inject(NgZone);
  private ws!: WebSocket;

  private currentUserSignal = signal<User | null>(null);
  private loadingSignal = signal<boolean>(false);
  private sessionInvalidHandled = false;
  isLogin: boolean = false;

  constructor(private toastr: ToastrService) {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        if (userData.token) {
          this.fetchCurrentUser().subscribe({
            next: () => {
              this.isLogin = true;
              this.sessionInvalidHandled = false;
              this.connectWebSocket();
            },
            error: () => this.logout()
          });
        }
      } catch (error) {
        console.error('Error parsing stored user data:', error);
        localStorage.removeItem('currentUser');
      }
    }
  }

  handleSessionInvalid(): void {
    if (this.sessionInvalidHandled) return;
    this.sessionInvalidHandled = true;
    this.toastr.warning('Your account was logged in somewhere else.', 'Session Ended');
    this.Autologout();
  }

  private connectWebSocket(): void {
    const token = this.getToken();
    if (!token) return;

    this.ws = new WebSocket(`${environment.wsUrl}/ws/user/?admin_token=${token}`);

    // this.ws.onopen = () => console.log('WebSocket connected');

    this.ws.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        if (data.type === 'FORCE_LOGOUT') {
          this.ngZone.run(() => this.handleSessionInvalid());
        }
      } catch (err) {
        console.error('WebSocket message parse error:', err);
      }
    };

    this.ws.onclose = () => {
      if (this.isLogin) {
        console.warn('WebSocket closed, reconnecting in 5s...');
        setTimeout(() => this.connectWebSocket(), 5000);
      }
    };

    this.ws.onerror = (err) => {
      console.error('WebSocket error:', err);
      this.ws.close();
    };
  }

  private disconnectWebSocket(): void {
    if (this.ws) {
      this.ws.onclose = null;
      this.ws.close();
      this.ws = undefined!;
    }
  }

  fetchCurrentUser(): Observable<User> {
    this.ngZone.run(() => this.loadingSignal.set(true));

    // this.loadingSignal.set(true);
    const storedUser = localStorage.getItem('currentUser');

    if (storedUser) {
      const user: User = JSON.parse(storedUser);
      this.ngZone.run(() => {
        this.currentUserSignal.set(user);
        this.loadingSignal.set(false);
      });
      // this.currentUserSignal.set(user);
      // this.loadingSignal.set(false);
      return of(user);
    } else {
      this.ngZone.run(() => this.loadingSignal.set(false));
      this.logout();
      return throwError(() => new Error('No user found'));
      // this.loadingSignal.set(false);
      // this.logout();
      // return throwError(() => new Error('No user found'));
    }
  }

  get isLoading(): boolean {
    return this.loadingSignal();
  }

  public get currentUserValue(): User | null {
    return this.currentUserSignal();
  }

  public get currentUserName(): string | null {
    const currentUser = this.currentUserValue;
    return currentUser ? currentUser.user.name : 'John Doe';
  }

  login(email: string, password: string) {
    return this.http.post<User>(`${environment.apiUrl}/api/admin/login/`, { email, password }).pipe(
      tap((data: User) => {
        const userDetails = {
          user: {
            id: data.user.id,
            email: data.user.email,
            role: 'User'
          },
          token: data.token,
          refresh_token: data.refresh_token
        };

        localStorage.setItem('currentUser', JSON.stringify(userDetails));
        this.sessionInvalidHandled = false;

        this.fetchCurrentUser().subscribe({
          next: () => {
            this.isLogin = true;
            this.connectWebSocket();
            setTimeout(() => {
              this.toastr.success('Login successful!', 'Success');
            });
          },
          error: (error) => {
            console.error('Error fetching user after login:', error);
            this.isLogin = true;
            this.currentUserSignal.set(data);
            this.connectWebSocket();
          }
        });
      })
    );
  }

  isLoggedIn() {
    return this.isLogin;
  }

  logout() {
    this.disconnectWebSocket();
    this.sessionInvalidHandled = false;

    this.http.post<any>(`${environment.apiUrl}/api/user/logout/`, {}).subscribe(() => {
      localStorage.removeItem('currentUser');
      this.isLogin = false;
      this.currentUserSignal.set(null);
      this.loadingSignal.set(false);
      this.router.navigate(['/login']);
    });
  }

  Autologout() {
    this.disconnectWebSocket();
    localStorage.removeItem('currentUser');
    this.isLogin = false;
    this.currentUserSignal.set(null);
    this.loadingSignal.set(false);
    this.router.navigate(['/login']);
  }

  // --- REFRESH TOKEN ---
  refreshToken(): Observable<any> {
    const storedUser: any = localStorage.getItem('currentUser');
    const userData = JSON.parse(storedUser || '{}');

    if (!userData.refresh_token) {
      return throwError(() => new Error('No refresh token found'));
    }

    return this.http.post<any>(`${environment.apiUrl}/api/user/refresh-token/`, { refresh_token: userData.refresh_token }).pipe(
      tap((response) => {
        if (response.token) userData.token = response.token;
        if (response.refresh_token) userData.refresh_token = response.refresh_token;
        localStorage.setItem('currentUser', JSON.stringify(userData));
      }),
      catchError((error) => {
        console.error('Refresh token failed', error);
        return throwError(() => error);
      })
    );
  }

  getToken(): string | null {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      try {
        const userData = JSON.parse(storedUser);
        return userData.token || null;
      } catch {
        return null;
      }
    }
    return null;
  }

  // --- REGISTER ---
  register(id: string, email: string, password: string, firstName?: string, lastName?: string): Observable<User> {
    return this.http.post<User[]>(`${environment.apiUrl}/api/account/register`, { id, email, password, firstName, lastName }).pipe(
      switchMap((response) => {
        const users: User[] = Array.isArray(response) ? response : [response];
        const registeredUser = users.find((u: any) => u.email === email);

        if (!registeredUser) throw new Error('Registration successful but user not found in response');

        return this.login(email, password);
      }),
      catchError((error) => {
        console.error('Registration error:', error);
        throw error;
      })
    );
  }

  ngOnDestroy(): void {
    this.disconnectWebSocket();
  }
}
