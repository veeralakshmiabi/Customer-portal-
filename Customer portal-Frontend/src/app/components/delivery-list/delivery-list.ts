import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-delivery-list',
  templateUrl: './delivery-list.html',
  styleUrl: './delivery-list.scss',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class DeliveryListComponent {} 