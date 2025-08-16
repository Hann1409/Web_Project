import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CollectionService {
  private apiUrl = 'http://localhost:3002/collection';

  constructor(private http: HttpClient) { }

  getCollections(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}
