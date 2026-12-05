import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Destination, DestinationCategory, Category } from '../models/destination.model';

@Injectable({
  providedIn: 'root'
})
export class DestinationService {
  private readonly apiUrl = `${environment.apiUrl}/destinations`;
  private readonly categoriesApiUrl = `${environment.apiUrl}/categories`;

  constructor(private http: HttpClient) {}

  getDestinations(filters: {
    search?: string;
    category?: string;
    categorySlug?: string;
    region?: string;
    sort?: string;
    page?: number;
    limit?: number;
  } = {}): Observable<{
    success: boolean;
    destinations: Destination[];
    total: number;
    totalPages: number;
    currentPage: number;
  }> {
    let params = new HttpParams();
    if (filters.search) params = params.set('search', filters.search);
    if (filters.category && filters.category !== 'All') params = params.set('category', filters.category);
    if (filters.categorySlug) params = params.set('categorySlug', filters.categorySlug);
    if (filters.region && filters.region !== 'All') params = params.set('region', filters.region);
    if (filters.sort) params = params.set('sort', filters.sort);
    if (filters.page) params = params.set('page', filters.page.toString());
    if (filters.limit) params = params.set('limit', filters.limit.toString());

    return this.http.get<any>(this.apiUrl, { params });
  }

  getFeaturedDestinations(): Observable<{ success: boolean; destinations: Destination[] }> {
    return this.http.get<any>(`${this.apiUrl}/featured`);
  }

  getCategories(): Observable<{ success: boolean; categories: DestinationCategory[] }> {
    return this.http.get<any>(`${this.apiUrl}/categories`);
  }

  getOfficialCategories(): Observable<{ success: boolean; count: number; categories: Category[] }> {
    return this.http.get<any>(this.categoriesApiUrl);
  }

  getCategoryBySlug(slug: string): Observable<{
    success: boolean;
    category: Category;
    destinations: Destination[];
    destinationCount: number;
  }> {
    return this.http.get<any>(`${this.categoriesApiUrl}/${slug}`);
  }

  getDestination(idOrSlug: string): Observable<{ success: boolean; destination: Destination }> {
    return this.http.get<any>(`${this.apiUrl}/${idOrSlug}`);
  }

  createDestination(destData: Partial<Destination>): Observable<{ success: boolean; destination: Destination }> {
    return this.http.post<any>(this.apiUrl, destData);
  }

  updateDestination(id: string, destData: Partial<Destination>): Observable<{ success: boolean; destination: Destination }> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, destData);
  }

  deleteDestination(id: string): Observable<{ success: boolean; message: string }> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}
