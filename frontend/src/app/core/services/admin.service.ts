import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Booking } from '../models/booking.model';
import { TourPackage } from '../models/package.model';
import { User } from '../models/user.model';
import { Enquiry } from '../models/enquiry.model';

export interface DashboardStats {
  totalPackages: number;
  activePackages: number;
  totalCustomers: number;
  totalBookings: number;
  pendingBookings: number;
  confirmedBookings: number;
  cancelledBookings: number;
  completedBookings: number;
  totalEnquiries: number;
  newEnquiries: number;
  totalBookedValue: number;
  collectedRevenue: number;
  monthlyTrends: any[];
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {
  private readonly baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getDashboardStats(): Observable<{ success: boolean; stats: DashboardStats }> {
    return this.http.get<any>(`${this.baseUrl}/admin/dashboard`);
  }

  getAllBookings(filters: { search?: string; status?: string; paymentStatus?: string; page?: number; limit?: number } = {}): Observable<{
    success: boolean;
    bookings: Booking[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    let params = new HttpParams();
    if (filters.search) params = params.set('search', filters.search);
    if (filters.status && filters.status !== 'All') params = params.set('status', filters.status);
    if (filters.paymentStatus && filters.paymentStatus !== 'All') params = params.set('paymentStatus', filters.paymentStatus);
    if (filters.page) params = params.set('page', filters.page.toString());
    if (filters.limit) params = params.set('limit', filters.limit.toString());

    return this.http.get<any>(`${this.baseUrl}/admin/bookings`, { params });
  }

  updateBookingStatus(id: string, data: { bookingStatus?: string; paymentStatus?: string }): Observable<any> {
    return this.http.put(`${this.baseUrl}/admin/bookings/${id}/status`, data);
  }

  getAllCustomers(filters: { search?: string; page?: number; limit?: number } = {}): Observable<{
    success: boolean;
    customers: User[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    let params = new HttpParams();
    if (filters.search) params = params.set('search', filters.search);
    if (filters.page) params = params.set('page', filters.page.toString());
    if (filters.limit) params = params.set('limit', filters.limit.toString());

    return this.http.get<any>(`${this.baseUrl}/admin/customers`, { params });
  }

  // Package CRUD
  createPackage(data: any): Observable<{ success: boolean; package: TourPackage }> {
    return this.http.post<any>(`${this.baseUrl}/packages`, data);
  }

  updatePackage(id: string, data: any): Observable<{ success: boolean; package: TourPackage }> {
    return this.http.put<any>(`${this.baseUrl}/packages/${id}`, data);
  }

  deletePackage(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/packages/${id}`);
  }

  // Destination CRUD
  createDestination(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/destinations`, data);
  }

  updateDestination(id: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/destinations/${id}`, data);
  }

  deleteDestination(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/destinations/${id}`);
  }

  // Enquiries
  getEnquiries(filters: { status?: string; page?: number } = {}): Observable<{
    success: boolean;
    enquiries: Enquiry[];
    total: number;
  }> {
    let params = new HttpParams();
    if (filters.status && filters.status !== 'All') params = params.set('status', filters.status);
    if (filters.page) params = params.set('page', filters.page.toString());
    return this.http.get<any>(`${this.baseUrl}/enquiries`, { params });
  }

  updateEnquiry(id: string, data: { status?: string; adminNotes?: string }): Observable<any> {
    return this.http.put(`${this.baseUrl}/enquiries/${id}`, data);
  }

  deleteEnquiry(id: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/enquiries/${id}`);
  }
}
