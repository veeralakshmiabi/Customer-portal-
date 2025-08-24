
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { CustomerCreditDebitService } from '../../services/customer-creditdebit.service';

@Component({
  selector: 'app-credit-debit-memo',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule, CommonModule],
  templateUrl: './credit-debit-memo.html',
  styleUrl: './credit-debit-memo.scss'
})
export class CreditDebitMemoComponent implements OnInit {
  creditDebits: any[] = [];
  loading = true;
  error = '';

  constructor(private creditDebitService: CustomerCreditDebitService) {}

  ngOnInit() {
    const username = localStorage.getItem('username');
    if (username) {
      this.creditDebitService.getCreditDebits(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.creditDebits = Array.isArray(data) ? data : (data ? [data] : []);
          if (this.creditDebits.length === 0) {
            this.error = 'No credit/debit memo data found.';
          } else {
            this.error = '';
          }
        },
        error: (err) => {
          this.loading = false;
          this.creditDebits = [];
          this.error = err.message || 'Failed to load credit/debit memo data from backend.';
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }
}
