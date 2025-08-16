import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class JollyService {
  private apiUrl = 'http://localhost:3002/jolly';

  constructor(private http: HttpClient) { }

  getJollyProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
