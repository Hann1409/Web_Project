import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FlairService {
  private apiUrl = 'http://localhost:3002/flair';

  constructor(private http: HttpClient) { }

  getFlairProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
