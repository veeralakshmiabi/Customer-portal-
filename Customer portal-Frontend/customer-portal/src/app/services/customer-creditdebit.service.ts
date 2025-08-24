import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerCreditDebitService {
  private apiUrl = 'http://localhost:8000/custcd';
  
  constructor(private http: HttpClient) {}

  getCreditDebits(username: string): Observable<any[]> {
    return this.http.post<any>(this.apiUrl, { username }).pipe(
      map((response) => {
        const items =
          response?.Envelope?.Body?.ZFM_CUST_CREDITDEBIT_SVResponse?.EV_CREDITDEBIT_DATA?.item;
        if (!items) return [];
        return Array.isArray(items) ? items : [items];
      }),
      catchError((err) => {
        return throwError(() => err);
      })
    );
  }
}
