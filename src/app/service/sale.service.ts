import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SaleService {
  private apiUrl = 'http://localhost:3002/sale';

  constructor(private http: HttpClient) { }

  getSaleProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
