import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerDeliveryService {
  private apiUrl = 'http://localhost:8000/custdelivery';
  
  constructor(private http: HttpClient) {}

  getDeliveries(username: string): Observable<any[]> {
    return this.http.post<any>(this.apiUrl, { username }).pipe(
      map((response) => {
        // Navigate to the delivery items in the SOAP response
        const items =
          response?.Envelope?.Body?.ZFM_CUST_DELIVERY_SVResponse?.ET_DELIVERY?.item;
        if (!items) return [];
        // Always return an array
        return Array.isArray(items) ? items : [items];
      }),
      catchError((err) => {
        return throwError(() => err);
      })
    );
  }
}
