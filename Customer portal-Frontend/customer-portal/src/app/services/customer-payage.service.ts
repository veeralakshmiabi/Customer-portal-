import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerPayageService {
  private apiUrl = 'http://localhost:8000/custpayage';
  
  constructor(private http: HttpClient) {}

  getPayages(username: string): Observable<any[]> {
    return this.http.post<any>(this.apiUrl, { username }).pipe(
      map((response) => {
        const items =
          response?.Envelope?.Body?.ZFM_CUST_PAYAGE_SVResponse?.ET_PAYAGE?.item;
        if (!items) return [];
        return Array.isArray(items) ? items : [items];
      }),
      catchError((err) => {
        return throwError(() => err);
      })
    );
  }
}
