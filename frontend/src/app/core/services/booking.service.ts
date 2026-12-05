import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking } from '../models/booking.model';

@Injectable({
  providedIn: 'root'
})
export class BookingService {
  private readonly apiUrl = `${environment.apiUrl}/bookings`;

  constructor(private http: HttpClient) {}

  createBooking(bookingData: any): Observable<{ success: boolean; message: string; booking: Booking }> {
    return this.http.post<any>(this.apiUrl, bookingData);
  }

  getMyBookings(): Observable<{ success: boolean; count: number; bookings: Booking[] }> {
    return this.http.get<any>(`${this.apiUrl}/my`);
  }

  getBooking(idOrRef: string): Observable<{ success: boolean; booking: Booking }> {
    return this.http.get<any>(`${this.apiUrl}/${idOrRef}`);
  }

  cancelBooking(id: string, reason: string): Observable<{ success: boolean; message: string; booking: Booking }> {
    return this.http.put<any>(`${this.apiUrl}/${id}/cancel`, { reason });
  }

  processPayment(idOrRef: string, paymentData: any): Observable<{ success: boolean; message: string; booking: Booking }> {
    return this.http.post<any>(`${this.apiUrl}/${idOrRef}/pay`, paymentData);
  }
}
