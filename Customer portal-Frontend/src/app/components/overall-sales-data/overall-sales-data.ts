import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-overall-sales-data',
  templateUrl: './overall-sales-data.html',
  styleUrl: './overall-sales-data.scss',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class OverallSalesDataComponent {} 