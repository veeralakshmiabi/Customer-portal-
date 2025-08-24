import { Component } from '@angular/core';
import { Location } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-invoice-details',
  templateUrl: './invoice-details.html',
  styleUrls: ['./invoice-details.scss'],
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class InvoiceDetailsComponent {
  constructor(private location: Location) {}

  goBack() {
    this.location.back(); // 👈 Navigates to previous page
  }
}
