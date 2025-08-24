
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { CustomerPayageService } from '../../services/customer-payage.service';

@Component({
  selector: 'app-payments-aging',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule, CommonModule],
  templateUrl: './payments-aging.html',
  styleUrl: './payments-aging.scss'
})
export class PaymentsAgingComponent implements OnInit {
  payages: any[] = [];
  loading = true;
  error = '';

  constructor(private payageService: CustomerPayageService) {}

  ngOnInit() {
    const username = localStorage.getItem('username');
    if (username) {
      this.payageService.getPayages(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.payages = Array.isArray(data) ? data : (data ? [data] : []);
          if (this.payages.length === 0) {
            this.error = 'No payment/aging data found.';
          } else {
            this.error = '';
          }
        },
        error: (err) => {
          this.loading = false;
          this.payages = [];
          this.error = err.message || 'Failed to load payment/aging data from backend.';
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }
}
