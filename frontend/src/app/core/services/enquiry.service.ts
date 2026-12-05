import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EnquiryService {
  private readonly apiUrl = `${environment.apiUrl}/enquiries`;

  constructor(private http: HttpClient) {}

  submitEnquiry(data: {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
  }): Observable<{ success: boolean; message: string; enquiry: any }> {
    return this.http.post<any>(this.apiUrl, data);
  }
}
