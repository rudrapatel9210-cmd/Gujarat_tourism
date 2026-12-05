import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { TourPackage } from '../models/package.model';

@Injectable({
  providedIn: 'root'
})
export class PackageService {
  private readonly apiUrl = `${environment.apiUrl}/packages`;

  constructor(private http: HttpClient) {}

  getPackages(filters: {
    search?: string;
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    duration?: number;
    sort?: string;
    page?: number;
    limit?: number;
  } = {}): Observable<{
    success: boolean;
    packages: TourPackage[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    let params = new HttpParams();
    if (filters.search) params = params.set('search', filters.search);
    if (filters.category && filters.category !== 'All') params = params.set('category', filters.category);
    if (filters.minPrice) params = params.set('minPrice', filters.minPrice.toString());
    if (filters.maxPrice) params = params.set('maxPrice', filters.maxPrice.toString());
    if (filters.duration) params = params.set('duration', filters.duration.toString());
    if (filters.sort) params = params.set('sort', filters.sort);
    if (filters.page) params = params.set('page', filters.page.toString());
    if (filters.limit) params = params.set('limit', filters.limit.toString());

    return this.http.get<any>(this.apiUrl, { params });
  }

  getFeaturedPackages(): Observable<{ success: boolean; packages: TourPackage[] }> {
    return this.http.get<any>(`${this.apiUrl}/featured`);
  }

  getPackage(idOrSlug: string): Observable<{ success: boolean; package: TourPackage }> {
    return this.http.get<any>(`${this.apiUrl}/${idOrSlug}`);
  }
}
