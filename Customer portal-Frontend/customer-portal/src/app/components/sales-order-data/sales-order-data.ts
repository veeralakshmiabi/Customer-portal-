import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Added for ngModel
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { CustomerSalesOrderService } from '../../services/customer-salesorder.service';

@Component({
  selector: 'app-sales-order-data',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    RouterModule,
    CommonModule,
    FormsModule // <-- Added
  ],
  templateUrl: './sales-order-data.html',
  styleUrl: './sales-order-data.scss'
})
export class SalesOrderDataComponent implements OnInit {
  salesOrders: any[] = [];
  filteredSalesOrders: any[] = [];
  loading = true;
  error = '';
  orderNoFilter = '';
  materialNoFilter = '';
  totalNetValue = 0;

  constructor(private salesOrderService: CustomerSalesOrderService) {}

  ngOnInit() {
    const username = localStorage.getItem('username');

    if (username) {
      this.salesOrderService.getSalesOrders(username).subscribe({
        next: (data) => {
          this.loading = false;
          this.salesOrders = Array.isArray(data) ? data : (data ? [data] : []);
          this.filteredSalesOrders = [...this.salesOrders];
          this.calculateNetValue();
        },
        error: (err) => {
          this.loading = false;
          this.salesOrders = [];
          this.filteredSalesOrders = [];
          this.error = err.message || 'Failed to load sales order data.';
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
    }
  }

  applyFilters() {
    this.filteredSalesOrders = this.salesOrders.filter(order => {
      const matchesOrderNo = this.orderNoFilter
        ? order.VBELN.toString().includes(this.orderNoFilter)
        : true;
      const matchesMaterialNo = this.materialNoFilter
        ? order.MATNR.toString().includes(this.materialNoFilter)
        : true;
      return matchesOrderNo && matchesMaterialNo;
    });
    this.calculateNetValue();
  }

  calculateNetValue() {
    this.totalNetValue = this.filteredSalesOrders.reduce(
      (sum, order) => sum + (parseFloat(order.NETWR) || 0),
      0
    );
  }
  
}
