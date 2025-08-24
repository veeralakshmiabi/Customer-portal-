import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterModule } from '@angular/router';
import { CustomerInquiryService } from '../../services/customer-inquiry.service';

@Component({
  selector: 'app-inquiry-data',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,          // ✅ needed for [(ngModel)]
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,   // ✅ material form field
    MatInputModule,       // ✅ matInput
    RouterModule
  ],
  templateUrl: './inquiry-data.html',
  styleUrl: './inquiry-data.scss'
})
export class InquiryDataComponent implements OnInit {
  inquiries: any[] = [];
  filteredInquiries: any[] = [];
  loading = true;
  error = '';
  rawResponse: any = null;

  filterInquiryNo = '';
  totalNetValue = 0;
  currency = '';

  constructor(private inquiryService: CustomerInquiryService) {}

  ngOnInit() {
    const username = localStorage.getItem('username');

    if (username) {
      this.inquiryService.getInquiry(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.rawResponse = data;
          this.inquiries = Array.isArray(data) ? data : (data ? [data] : []);
          // initialize filtered set and totals
          this.applyFilter('');
        },
        error: (err) => {
          this.loading = false;
          this.inquiries = [];
          this.filteredInquiries = [];
          this.error = err.message || 'Failed to load inquiry data from backend.';
          console.error('Inquiry data load error:', err);
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }

  // ✅ called on each input keystroke via (ngModelChange)
  applyFilter(val?: string) {
    const q = (val ?? this.filterInquiryNo ?? '').toString().trim();
    if (!q) {
      this.filteredInquiries = this.inquiries.slice();
    } else {
      this.filteredInquiries = this.inquiries.filter(it =>
        (it?.VBELN ?? '').toString().includes(q)
      );
    }

    // recompute totals & currency for the visible (filtered) rows
    this.totalNetValue = this.filteredInquiries.reduce((sum, it) => {
      const n = parseFloat((it?.NETWR ?? '0').toString().replace(/,/g, ''));
      return sum + (isNaN(n) ? 0 : n);
    }, 0);
    this.currency = this.filteredInquiries[0]?.WAERK ?? '';
  }
}
