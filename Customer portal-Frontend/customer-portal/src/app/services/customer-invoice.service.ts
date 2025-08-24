import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, catchError } from 'rxjs/operators';
import { Observable, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CustomerInvoiceService {
  private apiUrl = 'http://localhost:8000/custinvoice';
  private apiFormUrl = 'http://localhost:8000/custinvoiceform'; // ✅ For PDF Form

  constructor(private http: HttpClient) {}

  // ✅ Get Invoice List
  getInvoices(username: string): Observable<any[]> {
    return this.http.post<any>(this.apiUrl, { username }).pipe(
      map((response) => {
        const items =
          response?.Envelope?.Body?.ZFM_CUST_INVOICE_DISP_SVResponse?.ET_INVOICE?.item;
        if (!items) return [];
        return Array.isArray(items) ? items : [items];
      }),
      catchError((err) => throwError(() => err))
    );
  }

  // ✅ Get Invoice PDF Form
  getInvoiceForm(username: string, invoiceNo: string): Observable<string> {
    return this.http.post<any>(this.apiFormUrl, { username, invoiceNo }).pipe(
      map((response) => {
        return response?.Envelope?.Body?.ZFM_CUST_INVOICE_SVResponse?.P_PDF || '';
      }),
      catchError((err) => throwError(() => err))
    );
  }
}
