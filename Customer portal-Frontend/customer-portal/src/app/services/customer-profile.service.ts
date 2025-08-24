import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http'; // Import HttpHeaders
import { Observable, throwError } from 'rxjs'; // Import throwError
import { catchError, map } from 'rxjs/operators'; // Import catchError and map

@Injectable({
  providedIn: 'root'
})
export class CustomerProfileService {
  private loginUrl = 'http://localhost:8000/custprofile'; // This line is unused, can be removed

  constructor(private http: HttpClient) {}

  getProfile(username: string): Observable<any> {
    // Ensure Content-Type is application/json for the POST request body
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    // Make the POST request to the proxy endpoint
    return this.http.post<any>('/custprofile', { username }, { headers }).pipe(
      map(response => {
        // Log the full response for debugging purposes
       // console.log('Raw profile response from Node.js:', response);

        // Extract the ES_PROFILE object based on the Postman response structure
        if (response?.Envelope?.Body?.ZFM_CUST_PROFILE_SVResponse?.ES_PROFILE) {
          return response.Envelope.Body.ZFM_CUST_PROFILE_SVResponse.ES_PROFILE;
        } else if (response?.Envelope?.Body?.Fault) {
          // Handle SOAP Faults (e.g., if SAP returns an error for the profile request)
          const faultString = response.Envelope.Body.Fault.faultstring;
          const faultDetail = response.Envelope.Body.Fault.detail;
          console.error('SAP Backend Profile Fault:', faultString, faultDetail);
          throw new Error(faultDetail || faultString || 'SAP Backend Profile Request Failed');
        } else {
          // If the expected profile structure is not found, throw an error
          throw new Error('Profile data not found in the expected format.');
        }
      }),
      catchError(error => {
        console.error('Error fetching profile:', error);
        let errorMessage = 'Failed to load customer profile.';
        if (error.error instanceof ErrorEvent) {
          errorMessage = `Network Error: ${error.error.message}`;
        } else if (error.message) {
          errorMessage = error.message; // Use the message from the map operator if it's an Error
        } else if (error.status) {
          errorMessage = `Server responded with status ${error.status}: ${error.statusText || 'Unknown error'}`;
        }
        return throwError(() => new Error(errorMessage));
      })
    );
  }
}