import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'https://localhost:7227/api/Auth';
  private tokenKey = 'authToken';

  constructor(private http: HttpClient) {}

  // Login with backend database username/password
  login(username: string, password: string): Observable<{ token: string }> {
    return this.http.post<{ token: string }>(`${this.apiUrl}/login`, { username, password });
  }

  // Save token in localStorage
  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  // Get token from localStorage
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  // Check if user is authenticated
  get isAuthenticated(): boolean {
    return !!this.getToken();
  }

  // Logout
  logout() {
    localStorage.removeItem(this.tokenKey);
  }
}
