import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class HotService {
  private apiUrl = 'http://localhost:3002/hot';

  constructor(private http: HttpClient) { }

  getHotProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
