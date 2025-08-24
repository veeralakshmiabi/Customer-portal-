import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sales-order-data',
  templateUrl: './sales-order-data.html',
  styleUrl: './sales-order-data.scss',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class SalesOrderDataComponent {} 