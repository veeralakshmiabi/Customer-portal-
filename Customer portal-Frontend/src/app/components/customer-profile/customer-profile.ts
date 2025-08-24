import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-customer-profile',
  templateUrl: './customer-profile.html',
  styleUrl: './customer-profile.scss',
  standalone: true,
  imports: [MatCardModule]
})
export class CustomerProfileComponent {} 