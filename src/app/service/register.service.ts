import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {
  private apiUrl = 'http://localhost:3002'; // Base URL for the API

  constructor(private http: HttpClient) { }

  postRegister(user: any): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, user);
  }

  postLogin(usernameOrEmail: string, password: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/login`, { usernameOrEmail, password });
  }

  postForgotPassword(email: string): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/forgot-password`, { email });
  }

  postResetPassword(token: string, password: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/reset-password/${token}`, { password });
  }
}

