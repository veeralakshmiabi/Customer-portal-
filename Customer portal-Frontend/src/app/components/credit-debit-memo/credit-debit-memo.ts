import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-credit-debit-memo',
  templateUrl: './credit-debit-memo.html',
  styleUrl: './credit-debit-memo.scss',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class CreditDebitMemoComponent {} 