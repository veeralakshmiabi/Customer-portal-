import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../../services/login.service';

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
    loading = false;

    constructor(private router: Router, private loginService: LoginService) {}

    onLogin() {
      this.loading = true;
      this.loginService.login(this.customerId, this.password).subscribe({
        next: (res) => {
          this.loading = false;
          // Check for successful login in SOAP response
          if (res?.Envelope?.Body?.ZFM_CUST_LOGIN_SVResponse?.EV_STATUS === 'Login Successful') {
            localStorage.setItem('username', this.customerId);
            this.router.navigate(['/dashboard']);
          } else {
            alert('Invalid Customer ID or Password');
          }
        },
        error: () => {
          this.loading = false;
          alert('Login failed. Please try again.');
        }
      });
    }
}