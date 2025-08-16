import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SellerService {
  private apiUrl = 'http://localhost:3002/seller';

  constructor(private http: HttpClient) { }

  getSellerProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
