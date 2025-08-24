import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common'; // Import CommonModule
import { CustomerProfileService } from '../../services/customer-profile.service';

@Component({
  selector: 'app-customer-profile',
  standalone: true, // Assuming this is a standalone component
  imports: [
    MatCardModule,
    CommonModule // Required for *ngIf, *ngFor, etc.
  ],
  templateUrl: './customer-profile.html',
  styleUrl: './customer-profile.scss'
})
export class CustomerProfileComponent implements OnInit {
  profile: any = null; // Will hold the ES_PROFILE object
  loading = true;
  error = '';
  rawResponse: any = null; // To display the direct response from the service's map for debugging

  constructor(private profileService: CustomerProfileService) {}

  ngOnInit() {
    const username = localStorage.getItem('username'); // Ensure this is correctly set after login

    if (username) {
      this.profileService.getProfile(username).subscribe({
        next: (res) => {
          this.loading = false;
          // 'res' here is ALREADY the ES_PROFILE object because of the service's map operator.
          this.profile = res;
          this.rawResponse = res; // For debugging, rawResponse will also be ES_PROFILE
          console.log('Profile data assigned to this.profile:', this.profile);

          if (!this.profile || Object.keys(this.profile).length === 0) {
            this.error = 'Profile data received, but it is empty or invalid.';
            console.warn('Profile data empty or invalid:', this.profile);
          } else {
            this.error = ''; // Clear any previous error
          }
        },
        error: (err) => {
          this.loading = false;
          this.profile = null; // Clear profile on error
          this.rawResponse = err; // Assign the error object for debugging
          this.error = err.message || 'Failed to load profile from backend. Please check console for details.';
          console.error('Profile load error:', err);
        }
      });
    } else {
      this.loading = false;
      this.error = 'No user ID found in session. Please log in.';
      console.warn('Customer ID not found in localStorage.');
    }
  }

  // This method is no longer needed as the service directly returns ES_PROFILE
  // private findFirstObjectWithStrings(obj: any): any {
  //   if (obj && typeof obj === 'object') {
  //     const values = Object.values(obj);
  //     if (values.length && values.every(v => typeof v === 'string')) {
  //       return obj;
  //     }
  //     for (const v of values) {
  //       const found = this.findFirstObjectWithStrings(v);
  //       if (found) return found;
  //     }
  //   }
  //   return null;
  // }
}
