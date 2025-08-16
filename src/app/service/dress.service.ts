import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class DressService {
  private apiUrl = 'http://localhost:3002/dress';

  constructor(private http: HttpClient) { }

  getDressProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
  searchProducts(query: string): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.apiUrl}?search=${query}`);
  }
}
