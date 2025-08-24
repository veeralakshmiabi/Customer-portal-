import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrl: './login.scss',
  standalone: true,
  imports: [MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, FormsModule]
})
export class LoginComponent {
  customerId = '';
  password = '';

  constructor(private router: Router) {}

  onLogin() {
    // Simple mock authentication logic
    if (this.customerId === 'customer1' && this.password === 'password') {
      // Navigate to dashboard after successful login
      this.router.navigate(['/dashboard']);
    } else {
      alert('Invalid Customer ID or Password');
    }
  }
} 