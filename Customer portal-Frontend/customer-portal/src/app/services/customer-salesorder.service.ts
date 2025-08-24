import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CustomerSalesOrderService {
  private apiUrl = 'http://localhost:8000/custsalesorder';
  
  constructor(private http: HttpClient) {}

  getSalesOrders(username: string): Observable<any[]> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<any>(this.apiUrl, { username }, { headers }).pipe(
      map(response => {
        let items = response?.Envelope?.Body?.ZFM_CUST_SALESORDER_SVResponse?.ET_SALESORDERS?.item;
        if (!items) return [];
        if (Array.isArray(items)) return items;
        return [items];
      }),
      catchError(error => {
        console.error('Error fetching sales orders:', error);
        return throwError(() => new Error('Failed to load sales order data.'));
      })
    );
  }
}
