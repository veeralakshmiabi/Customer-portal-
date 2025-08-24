import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CustomerDeliveryService } from '../../services/customer-delivery.service';

@Component({
  selector: 'app-delivery-list',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    RouterModule,
    CommonModule,
    FormsModule
  ],
  templateUrl: './delivery-list.html',
  styleUrl: './delivery-list.scss'
})
export class DeliveryListComponent implements OnInit {
  deliveries: any[] = [];
  filteredDeliveries: any[] = [];
  filterDeliveryNo: string = '';
  loading = true;
  error = '';
  sortAsc = true;

  constructor(private deliveryService: CustomerDeliveryService, private router: Router) {}

  ngOnInit() {
    const username = localStorage.getItem('username');
    if (username) {
      this.deliveryService.getDeliveries(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.deliveries = Array.isArray(data) ? data : (data ? [data] : []);
          this.filteredDeliveries = [...this.deliveries];
          if (this.deliveries.length === 0) {
            this.error = 'No delivery data found.';
          } else {
            this.error = '';
          }
        },
        error: (err) => {
          this.loading = false;
          this.deliveries = [];
          this.filteredDeliveries = [];
          this.error = err.message || 'Failed to load delivery data from backend.';
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }

  goBack() {
    this.router.navigate(['/dashboard']);
  }

  applyFilter() {
    const term = this.filterDeliveryNo.trim().toLowerCase();
    this.filteredDeliveries = this.deliveries.filter((d) =>
      d.VBELN.toLowerCase().includes(term)
    );
  }

  sortByDate(field: string) {
    this.sortAsc = !this.sortAsc;
    this.filteredDeliveries.sort((a, b) => {
      const dateA = new Date(a[field]);
      const dateB = new Date(b[field]);
      return this.sortAsc ? dateA.getTime() - dateB.getTime() : dateB.getTime() - dateA.getTime();
    });
  }
}
