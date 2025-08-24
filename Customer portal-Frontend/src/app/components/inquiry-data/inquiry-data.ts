import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-inquiry-data',
  templateUrl: './inquiry-data.html',
  styleUrl: './inquiry-data.scss',
  standalone: true,
  imports: [MatCardModule, MatButtonModule, RouterModule]
})
export class InquiryDataComponent {} 