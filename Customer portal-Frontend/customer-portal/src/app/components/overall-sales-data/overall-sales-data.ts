
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { CustomerOverallSalesService } from '../../services/customer-overallsales.service';

@Component({
  selector: 'app-overall-sales-data',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule, CommonModule],
  templateUrl: './overall-sales-data.html',
  styleUrl: './overall-sales-data.scss'
})
export class OverallSalesDataComponent implements OnInit {
  overallSales: any[] = [];
  loading = true;
  error = '';

  constructor(private overallSalesService: CustomerOverallSalesService) {}

  ngOnInit() {
    const username = localStorage.getItem('username');
    if (username) {
      this.overallSalesService.getOverallSales(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.overallSales = Array.isArray(data) ? data : (data ? [data] : []);
          if (this.overallSales.length === 0) {
            this.error = 'No overall sales data found.';
          } else {
            this.error = '';
          }
        },
        error: (err) => {
          this.loading = false;
          this.overallSales = [];
          this.error = err.message || 'Failed to load overall sales data from backend.';
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }
}
