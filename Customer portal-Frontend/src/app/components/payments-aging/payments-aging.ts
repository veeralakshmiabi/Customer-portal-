import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-payments-aging',
  templateUrl: './payments-aging.html',
  styleUrl: './payments-aging.scss',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class PaymentsAgingComponent {} 