import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class CustomerInquiryService {
  private apiUrl = 'http://localhost:8000/custinquiry';
  
  constructor(private http: HttpClient) {}

  getInquiry(username: string): Observable<any[]> {
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });
    return this.http.post<any>(this.apiUrl, { username }, { headers }).pipe(
      map(response => {
        // Extract the item array from the SAP response
        let items = response?.Envelope?.Body?.ZFM_CUST_INQUIRY_SVResponse?.ET_INQUIRY_DATA?.item;
        if (!items) return [];
        if (Array.isArray(items)) return items;
        return [items]; // If only one item, wrap in array
      }),
      catchError(error => {
        console.error('Error fetching inquiry:', error);
        return throwError(() => new Error('Failed to load inquiry data.'));
      })
    );
  }
}
