import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { CommonModule } from '@angular/common';
import { CustomerInvoiceService } from '../../services/customer-invoice.service';
import { HttpClient } from '@angular/common/http';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';



@Component({
  selector: 'app-invoice-details',
  standalone: true,
  imports: [MatCardModule, RouterModule, MatInputModule, MatButtonModule, FormsModule, CommonModule],
  templateUrl: './invoice-details.html',
  styleUrl: './invoice-details.scss'
})
export class InvoiceDetailsComponent implements OnInit {
  invoices: any[] = [];
  loading = true;
  error = '';

  pdfBase64Map: { [invoiceNo: string]: string } = {};
  pdfUrlMap: { [invoiceNo: string]: SafeResourceUrl } = {}; // ✅ now SafeResourceUrl
  fetchingPdfMap: { [invoiceNo: string]: boolean } = {};
  pdfErrorMap: { [invoiceNo: string]: string } = {};
  previewInvoiceNo: string | null = null;

  constructor(
    private router: Router,
    private invoiceService: CustomerInvoiceService,
    private http: HttpClient,
    private sanitizer: DomSanitizer   // ✅ inject sanitizer
  ) {}

  ngOnInit() {
    const username = localStorage.getItem('username');
    if (username) {
      this.invoiceService.getInvoices(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.invoices = Array.isArray(data) ? data : (data ? [data] : []);
          this.error = this.invoices.length === 0 ? 'No invoice data found.' : '';
        },
        error: (err) => {
          this.loading = false;
          this.invoices = [];
          this.error = err.message || 'Failed to load invoice data from backend.';
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }

  goTo(path: string) {
    const cleanPath = path.startsWith('/') ? path.substring(1) : path;
    this.router.navigate([cleanPath]);
  }

  previewPDF(invoiceNo: string) {
    this.pdfErrorMap[invoiceNo] = '';

    // If already cached, just set preview
    const existingUrl = this.pdfUrlMap[invoiceNo];
    if (existingUrl) {
      this.previewInvoiceNo = invoiceNo;
      return;
    }

    const username = localStorage.getItem('username');
    if (!username) {
      this.pdfErrorMap[invoiceNo] = 'No user ID found in session. Please log in.';
      return;
    }

    this.http
      .post<any>('http://localhost:8000/custinvoiceform', { username, invoiceNo })
      .subscribe({
        next: (res) => {
          const pdf = res?.Envelope?.Body?.ZFM_CUST_INVOICE_SVResponse?.P_PDF || null;
          if (pdf) {
            // Convert base64 → Blob → Object URL
            const blobUrl = this.base64ToBlobUrl(pdf);

            // ✅ Sanitize the URL for Angular
            const safeUrl = this.sanitizer.bypassSecurityTrustResourceUrl(blobUrl);

            // Store for reuse
            this.pdfBase64Map[invoiceNo] = pdf;
            this.pdfUrlMap[invoiceNo] = safeUrl;

            // Show preview
            this.previewInvoiceNo = invoiceNo;
          } else {
            this.pdfErrorMap[invoiceNo] = 'No PDF data found in response.';
          }
        },
        error: (err) => {
          this.pdfErrorMap[invoiceNo] = err.message || 'Failed to fetch invoice PDF.';
        }
      });
  }

  downloadPDF(invoiceNo: string) {
    const username = localStorage.getItem('username');
    this.pdfErrorMap[invoiceNo] = '';
    if (!username) {
      this.pdfErrorMap[invoiceNo] = 'No user ID found in session. Please log in.';
      return;
    }

    this.http
      .post<any>('http://localhost:8000/custinvoiceform', { username, invoiceNo })
      .subscribe({
        next: (res) => {
          const pdf = res?.Envelope?.Body?.ZFM_CUST_INVOICE_SVResponse?.P_PDF || null;
          if (pdf) {
            const link = document.createElement('a');
            link.href = 'data:application/pdf;base64,' + pdf;
            link.download = `invoice_${invoiceNo}.pdf`;
            link.click();
          } else {
            this.pdfErrorMap[invoiceNo] = 'No PDF data found in response.';
          }
        },
        error: (err) => {
          this.pdfErrorMap[invoiceNo] = err.message || 'Failed to fetch invoice PDF.';
        }
      });
  }

  private base64ToBlobUrl(base64: string): string {
    const byteCharacters = atob(base64);
    const byteNumbers = new Array(byteCharacters.length)
      .fill(0)
      .map((_, i) => byteCharacters.charCodeAt(i));
    const byteArray = new Uint8Array(byteNumbers);
    const blob = new Blob([byteArray], { type: 'application/pdf' });
    return URL.createObjectURL(blob);
  }
  searchTerm = '';
sortColumn: string = '';
sortDirection: 'asc' | 'desc' = 'asc';

// Filtering
getFilteredInvoices() {
  let filtered = this.invoices.filter(item =>
    item.VBELN.toString().includes(this.searchTerm) ||
    item.FRDAT.toString().includes(this.searchTerm) ||
    item.NETWR.toString().includes(this.searchTerm)
  );

  // Sorting
  if (this.sortColumn) {
    filtered = filtered.sort((a, b) => {
      const valA = a[this.sortColumn];
      const valB = b[this.sortColumn];
      return this.sortDirection === 'asc'
        ? (valA > valB ? 1 : -1)
        : (valA < valB ? 1 : -1);
    });
  }
  return filtered;
}

sortData(column: string) {
  if (this.sortColumn === column) {
    this.sortDirection = this.sortDirection === 'asc' ? 'desc' : 'asc';
  } else {
    this.sortColumn = column;
    this.sortDirection = 'asc';
  }
}

// Modal controls
openPreview(invoiceNo: string) {
  this.previewPDF(invoiceNo);
}

closePreview() {
  this.previewInvoiceNo = null;
}

}