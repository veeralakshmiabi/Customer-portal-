import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerOverallSalesService {
  private apiUrl = 'http://localhost:8000/custoverallsales';
  
  constructor(private http: HttpClient) {}

  getOverallSales(username: string): Observable<any[]> {
    return this.http.post<any>(this.apiUrl, { username }).pipe(
      map((response) => {
        const items =
          response?.Envelope?.Body?.ZFM_CUST_OVERALLSALES_SVResponse?.ET_OVERALL_SALESORDER?.item;
        if (!items) return [];
        return Array.isArray(items) ? items : [items];
      }),
      catchError((err) => {
        return throwError(() => err);
      })
    );
  }
}
