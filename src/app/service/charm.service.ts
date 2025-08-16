import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CharmService {
  private apiUrl = 'http://localhost:3002/charm';

  constructor(private http: HttpClient) { }

  getCharmProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
