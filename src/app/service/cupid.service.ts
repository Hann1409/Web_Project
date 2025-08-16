import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CupidService {
  private apiUrl = 'http://localhost:3002/cupid';

  constructor(private http: HttpClient) { }

  getCupidProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
