import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoginService {
  private loginUrl = 'http://localhost:8000/custlogin';
  constructor(private http: HttpClient) {}

  login(customerId: string, password: string): Observable<any> {
    
    return this.http.post<any>('/custlogin', {
      username: customerId,
      password: password
    });
  }
}
