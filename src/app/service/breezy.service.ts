import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BreezyService {
  private apiUrl = 'http://localhost:3002/breezy';

  constructor(private http: HttpClient) { }

  getBreezyProducts(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
