import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { DestinationService } from '../../../core/services/destination.service';
import { ToastService } from '../../../core/services/toast.service';
import { Destination, Category } from '../../../core/models/destination.model';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';
import { MISSING_DESTINATION_IMAGE_PLACEHOLDER } from '../../../core/constants/destination-images';

@Component({
  selector: 'app-admin-destinations',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, AdminNavComponent],
  template: `
    <app-admin-nav></app-admin-nav>
    <div class="admin-destinations-page">
      <div class="container">
        <!-- Page Header -->
        <div class="page-header">
          <div>
            <span class="badge badge-navy">Destination Inventory</span>
            <h2>Destinations Management</h2>
            <p>Create, update, and manage official Gujarat destinations across all 9 tourism categories.</p>
          </div>
          <button (click)="openCreateModal()" class="btn btn-primary">
            + Add New Destination
          </button>
        </div>

        <!-- Filter & Search Controls -->
        <div class="filter-card">
          <div class="search-input-wrap">
            <span class="search-icon">🔍</span>
            <input 
              type="text" 
              [(ngModel)]="searchQuery" 
              placeholder="Search by name, district, or keyword..." 
              class="form-control"
            />
          </div>

          <div class="filter-select-wrap">
            <label>Category:</label>
            <select [(ngModel)]="selectedCategory" class="form-control">
              <option value="All">All Categories ({{ destinations().length }})</option>
              <option *ngFor="let cat of categories()" [value]="cat.name">
                {{ cat.name }}
              </option>
            </select>
          </div>

          <div class="count-summary">
            Showing <strong>{{ filteredDestinations().length }}</strong> of <strong>{{ destinations().length }}</strong> destinations
          </div>
        </div>

        <!-- Table Card -->
        <div class="table-card" *ngIf="!isLoading(); else loadingTpl">
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Preview</th>
                  <th>Destination Name</th>
                  <th>Category</th>
                  <th>District</th>
                  <th>Rating</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let dest of filteredDestinations()">
                  <td class="thumb-cell">
                    <img 
                      [src]="dest.images && dest.images[0]?.url ? dest.images[0].url : fallbackImg" 
                      [alt]="dest.name"
                      (error)="onImgError($event)"
                      class="table-thumb"
                    />
                  </td>
                  <td>
                    <strong>{{ dest.name }}</strong>
                    <small class="slug-text">/destinations/{{ dest.slug }}</small>
                  </td>
                  <td>
                    <span class="badge badge-gold">{{ dest.category }}</span>
                  </td>
                  <td>
                    <span class="district-text">📍 {{ dest.location?.district || 'Gujarat' }}</span>
                  </td>
                  <td>
                    <span class="rating-val">★ {{ dest.rating }}</span>
                  </td>
                  <td>
                    <span 
                      class="badge" 
                      [class.badge-success]="dest.featured" 
                      [class.badge-secondary]="!dest.featured"
                    >
                      {{ dest.featured ? 'Featured' : 'Standard' }}
                    </span>
                  </td>
                  <td>
                    <div class="action-btn-group">
                      <a [routerLink]="['/destinations', dest.slug]" target="_blank" class="action-btn view-btn" title="View Public Page">
                        👁️
                      </a>
                      <button (click)="openEditModal(dest)" class="action-btn edit-btn" title="Edit Destination">
                        ✏️
                      </button>
                      <button (click)="confirmDelete(dest)" class="action-btn delete-btn" title="Delete Destination">
                        🗑️
                      </button>
                    </div>
                  </td>
                </tr>
                <tr *ngIf="filteredDestinations().length === 0">
                  <td colspan="7" class="text-center empty-cell">
                    No destinations match your search or filter criteria.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <ng-template #loadingTpl>
          <div class="loading-state">
            <div class="spinner"></div>
            <p>Loading Gujarat Destinations Inventory...</p>
          </div>
        </ng-template>
      </div>

      <!-- CREATE / EDIT MODAL -->
      <div class="modal-backdrop" *ngIf="showModal()">
        <div class="modal-container">
          <div class="modal-header">
            <h3>{{ editingDestination() ? 'Edit Destination' : 'Create New Destination' }}</h3>
            <button (click)="closeModal()" class="close-btn">&times;</button>
          </div>

          <form [formGroup]="destForm" (ngSubmit)="saveDestination()" class="modal-form">
            <div class="form-row">
              <div class="form-group col-8">
                <label>Destination Name *</label>
                <input type="text" formControlName="name" class="form-control" placeholder="e.g. Rani ki Vav" />
                <span class="err-text" *ngIf="destForm.get('name')?.invalid && destForm.get('name')?.touched">Name is required</span>
              </div>
              <div class="form-group col-4">
                <label>Category *</label>
                <select formControlName="category" class="form-control">
                  <option *ngFor="let cat of categories()" [value]="cat.name">{{ cat.name }}</option>
                </select>
              </div>
            </div>

            <div class="form-row">
              <div class="form-group col-6">
                <label>District *</label>
                <input type="text" formControlName="district" class="form-control" placeholder="e.g. Patan, Gir Somnath, Kutch" />
              </div>
              <div class="form-group col-3">
                <label>Rating (1.0 - 5.0)</label>
                <input type="number" formControlName="rating" step="0.1" min="1" max="5" class="form-control" />
              </div>
              <div class="form-group col-3">
                <label>Featured?</label>
                <div class="checkbox-wrap">
                  <input type="checkbox" formControlName="featured" id="featCheck" />
                  <label for="featCheck">Display on Home</label>
                </div>
              </div>
            </div>

            <div class="form-group">
              <label>Tagline *</label>
              <input type="text" formControlName="tagline" class="form-control" placeholder="Compelling subtitle summary..." />
            </div>

            <div class="form-group">
              <label>Short Description (1-2 sentences)</label>
              <textarea formControlName="shortDescription" rows="2" class="form-control" placeholder="Crisp synopsis for destination cards..."></textarea>
            </div>

            <div class="form-group">
              <label>Full Description / Editorial</label>
              <textarea formControlName="description" rows="3" class="form-control" placeholder="Comprehensive background narrative..."></textarea>
            </div>

            <div class="form-group">
              <label>Historical or Geographical Information</label>
              <textarea formControlName="historyOrGeography" rows="2" class="form-control" placeholder="Historical chronology, founding dynasty, geological terrain..."></textarea>
            </div>

            <div class="form-row">
              <div class="form-group col-6">
                <label>Best Time to Visit</label>
                <input type="text" formControlName="bestTimeToVisit" class="form-control" placeholder="e.g. October to March" />
              </div>
              <div class="form-group col-3">
                <label>Entry Fee</label>
                <input type="text" formControlName="entryFee" class="form-control" placeholder="e.g. Free or ₹40" />
              </div>
              <div class="form-group col-3">
                <label>Visiting Timings</label>
                <input type="text" formControlName="timings" class="form-control" placeholder="e.g. 8:00 AM - 6:00 PM" />
              </div>
            </div>

            <div class="form-group">
              <label>Main Attractions (comma-separated)</label>
              <input type="text" formControlName="mainAttractionsRaw" class="form-control" placeholder="Attraction 1, Attraction 2, Attraction 3..." />
            </div>

            <div class="form-group">
              <label>Suggested Activities (comma-separated)</label>
              <input type="text" formControlName="suggestedActivitiesRaw" class="form-control" placeholder="Activity 1, Activity 2, Activity 3..." />
            </div>

            <div class="form-group">
              <label>Nearby Destinations (comma-separated)</label>
              <input type="text" formControlName="nearbyDestinationsRaw" class="form-control" placeholder="Nearby City 1, Nearby Monument 2..." />
            </div>

            <div class="form-row">
              <div class="form-group col-8">
                <label>Primary Image URL *</label>
                <input type="text" formControlName="imageUrl" class="form-control" placeholder="/assets/destinations/..." />
              </div>
              <div class="form-group col-4">
                <label>Image Caption</label>
                <input type="text" formControlName="imageCaption" class="form-control" placeholder="e.g. Front facade view" />
              </div>
            </div>

            <div class="modal-footer">
              <button type="button" (click)="closeModal()" class="btn btn-secondary">Cancel</button>
              <button type="submit" [disabled]="destForm.invalid || isSaving()" class="btn btn-primary">
                {{ isSaving() ? 'Saving...' : (editingDestination() ? 'Update Destination' : 'Create Destination') }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
      background: #f8fafc;
      min-height: 100vh;
      font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    }

    .admin-destinations-page {
      padding: 2.5rem 0 5rem;
    }

    .container {
      max-width: 1320px;
      margin: 0 auto;
      padding: 0 1.5rem;
    }

    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 2rem;
    }
    .page-header h2 {
      font-size: 2rem;
      font-weight: 700;
      color: #0f172a;
      margin: 0.25rem 0 0.5rem;
    }
    .page-header p {
      color: #64748b;
      font-size: 0.95rem;
      margin: 0;
    }

    /* BADGES */
    .badge {
      display: inline-block;
      padding: 0.25rem 0.65rem;
      border-radius: 9999px;
      font-size: 0.75rem;
      font-weight: 700;
    }
    .badge-navy {
      background: #0f172a;
      color: #ffffff;
    }
    .badge-gold {
      background: #fef3c7;
      color: #92400e;
    }
    .badge-success {
      background: #dcfce7;
      color: #166534;
    }
    .badge-secondary {
      background: #f1f5f9;
      color: #64748b;
    }

    /* FILTER CARD */
    .filter-card {
      background: #ffffff;
      padding: 1.25rem 1.5rem;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 1.5rem;
      margin-bottom: 1.5rem;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.03);
    }
    .search-input-wrap {
      flex: 1;
      min-width: 280px;
      position: relative;
    }
    .search-icon {
      position: absolute;
      left: 1rem;
      top: 50%;
      transform: translateY(-50%);
      opacity: 0.5;
    }
    .search-input-wrap input {
      padding-left: 2.75rem;
    }
    .filter-select-wrap {
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }
    .filter-select-wrap label {
      font-size: 0.875rem;
      font-weight: 600;
      color: #64748b;
      white-space: nowrap;
    }
    .count-summary {
      font-size: 0.9rem;
      color: #64748b;
      margin-left: auto;
    }

    /* TABLE */
    .table-card {
      background: #ffffff;
      border-radius: 12px;
      border: 1px solid #e2e8f0;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.04);
      overflow: hidden;
    }
    .table-responsive {
      overflow-x: auto;
    }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      text-align: left;
    }
    .data-table th {
      background: #f8fafc;
      padding: 1rem 1.25rem;
      font-size: 0.8rem;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: #64748b;
      font-weight: 700;
      border-bottom: 1px solid #e2e8f0;
    }
    .data-table td {
      padding: 1rem 1.25rem;
      border-bottom: 1px solid #f1f5f9;
      font-size: 0.9rem;
      vertical-align: middle;
    }
    .data-table tr:hover {
      background: #fafafa;
    }
    .thumb-cell {
      width: 64px;
    }
    .table-thumb {
      width: 54px;
      height: 42px;
      object-fit: cover;
      border-radius: 6px;
      border: 1px solid #e2e8f0;
    }
    .slug-text {
      display: block;
      color: #94a3b8;
      font-size: 0.75rem;
      font-family: monospace;
      margin-top: 0.2rem;
    }
    .district-text {
      color: #334155;
      font-weight: 500;
    }
    .rating-val {
      font-weight: 700;
      color: #d97706;
    }
    .empty-cell {
      padding: 3rem;
      color: #94a3b8;
      font-style: italic;
    }

    /* ACTIONS */
    .action-btn-group {
      display: flex;
      gap: 0.5rem;
    }
    .action-btn {
      width: 32px;
      height: 32px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border-radius: 6px;
      border: 1px solid #e2e8f0;
      background: #ffffff;
      cursor: pointer;
      text-decoration: none;
      font-size: 0.9rem;
      transition: all 0.2s ease;
    }
    .action-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
    }
    .view-btn:hover { background: #eff6ff; border-color: #bfdbfe; }
    .edit-btn:hover { background: #fefce8; border-color: #fef08a; }
    .delete-btn:hover { background: #fef2f2; border-color: #fecaca; }

    /* BUTTONS */
    .btn {
      padding: 0.65rem 1.25rem;
      border-radius: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      cursor: pointer;
      border: none;
      transition: all 0.2s ease;
    }
    .btn-primary {
      background: #0f172a;
      color: #ffffff;
    }
    .btn-primary:hover:not(:disabled) {
      background: #d4af37;
      color: #0b1a30;
    }
    .btn-secondary {
      background: #f1f5f9;
      color: #334155;
    }
    .btn-secondary:hover {
      background: #e2e8f0;
    }

    /* MODAL */
    .modal-backdrop {
      position: fixed;
      inset: 0;
      background: rgba(15, 23, 42, 0.6);
      backdrop-filter: blur(4px);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 1000;
      padding: 1.5rem;
    }
    .modal-container {
      background: #ffffff;
      border-radius: 16px;
      width: 100%;
      max-width: 800px;
      max-height: 90vh;
      overflow-y: auto;
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
    }
    .modal-header {
      padding: 1.25rem 1.5rem;
      border-bottom: 1px solid #e2e8f0;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .modal-header h3 {
      font-size: 1.25rem;
      font-weight: 700;
      color: #0f172a;
      margin: 0;
    }
    .close-btn {
      background: none;
      border: none;
      font-size: 1.5rem;
      color: #94a3b8;
      cursor: pointer;
    }
    .modal-form {
      padding: 1.5rem;
    }
    .form-group {
      margin-bottom: 1rem;
    }
    .form-group label {
      display: block;
      font-size: 0.85rem;
      font-weight: 600;
      color: #334155;
      margin-bottom: 0.35rem;
    }
    .form-control {
      width: 100%;
      padding: 0.65rem 0.85rem;
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      font-size: 0.9rem;
      outline: none;
      transition: border-color 0.2s ease;
      box-sizing: border-box;
    }
    .form-control:focus {
      border-color: #d4af37;
      box-shadow: 0 0 0 3px rgba(212, 175, 55, 0.15);
    }
    .form-row {
      display: flex;
      gap: 1rem;
    }
    .col-3 { flex: 3; }
    .col-4 { flex: 4; }
    .col-6 { flex: 6; }
    .col-8 { flex: 8; }
    .checkbox-wrap {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      margin-top: 0.6rem;
    }
    .checkbox-wrap label {
      margin: 0;
      cursor: pointer;
    }
    .modal-footer {
      display: flex;
      justify-content: flex-end;
      gap: 1rem;
      margin-top: 1.5rem;
      padding-top: 1rem;
      border-top: 1px solid #e2e8f0;
    }
    .err-text {
      color: #ef4444;
      font-size: 0.75rem;
      margin-top: 0.25rem;
      display: block;
    }

    /* LOADING SPINNER */
    .loading-state {
      padding: 5rem 1rem;
      text-align: center;
    }
    .spinner {
      width: 44px;
      height: 44px;
      border: 3px solid #e2e8f0;
      border-top-color: #d4af37;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 1rem;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class AdminDestinationsComponent implements OnInit {
  private destinationService = inject(DestinationService);
  private toastService = inject(ToastService);
  private fb = inject(FormBuilder);

  destinations = signal<Destination[]>([]);
  categories = signal<Category[]>([]);
  isLoading = signal<boolean>(true);
  isSaving = signal<boolean>(false);

  showModal = signal<boolean>(false);
  editingDestination = signal<Destination | null>(null);

  searchQuery: string = '';
  selectedCategory: string = 'All';

  readonly fallbackImg = MISSING_DESTINATION_IMAGE_PLACEHOLDER;

  destForm: FormGroup = this.fb.group({
    name: ['', [Validators.required]],
    category: ['Heritage Sites', [Validators.required]],
    district: ['', [Validators.required]],
    rating: [4.8, [Validators.min(1), Validators.max(5)]],
    featured: [false],
    tagline: ['', [Validators.required]],
    shortDescription: [''],
    description: [''],
    historyOrGeography: [''],
    bestTimeToVisit: ['October to March'],
    entryFee: ['Free'],
    timings: ['8:00 AM - 6:00 PM'],
    mainAttractionsRaw: [''],
    suggestedActivitiesRaw: [''],
    nearbyDestinationsRaw: [''],
    imageUrl: ['', [Validators.required]],
    imageCaption: ['']
  });

  filteredDestinations = computed(() => {
    let list = [...this.destinations()];
    const query = this.searchQuery.trim().toLowerCase();

    if (query) {
      list = list.filter(d => 
        d.name.toLowerCase().includes(query) ||
        (d.location?.district && d.location.district.toLowerCase().includes(query)) ||
        d.category.toLowerCase().includes(query) ||
        (d.tagline && d.tagline.toLowerCase().includes(query))
      );
    }

    if (this.selectedCategory !== 'All') {
      list = list.filter(d => d.category === this.selectedCategory);
    }

    return list;
  });

  ngOnInit(): void {
    this.loadCategories();
    this.loadDestinations();
  }

  loadCategories(): void {
    this.destinationService.getOfficialCategories().subscribe({
      next: (res) => {
        if (res.success && res.categories) {
          this.categories.set(res.categories);
        }
      }
    });
  }

  loadDestinations(): void {
    this.isLoading.set(true);
    this.destinationService.getDestinations({ limit: 100 }).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        if (res.success && res.destinations) {
          this.destinations.set(res.destinations);
        }
      },
      error: () => {
        this.isLoading.set(false);
        this.toastService.error('Failed to load destinations');
      }
    });
  }

  openCreateModal(): void {
    this.editingDestination.set(null);
    this.destForm.reset({
      name: '',
      category: this.categories()[0]?.name || 'Heritage Sites',
      district: '',
      rating: 4.8,
      featured: false,
      tagline: '',
      shortDescription: '',
      description: '',
      historyOrGeography: '',
      bestTimeToVisit: 'October to March',
      entryFee: 'Free',
      timings: '8:00 AM - 6:00 PM',
      mainAttractionsRaw: '',
      suggestedActivitiesRaw: '',
      nearbyDestinationsRaw: '',
      imageUrl: MISSING_DESTINATION_IMAGE_PLACEHOLDER,
      imageCaption: ''
    });
    this.showModal.set(true);
  }

  openEditModal(dest: Destination): void {
    this.editingDestination.set(dest);
    this.destForm.patchValue({
      name: dest.name,
      category: dest.category,
      district: dest.location?.district || '',
      rating: dest.rating || 4.5,
      featured: dest.featured || false,
      tagline: dest.tagline || '',
      shortDescription: dest.shortDescription || '',
      description: dest.description || '',
      historyOrGeography: dest.historyOrGeography || dest.history || '',
      bestTimeToVisit: dest.bestTimeToVisit || '',
      entryFee: dest.entryFee || 'Free',
      timings: dest.timings || '8:00 AM - 6:00 PM',
      mainAttractionsRaw: (dest.mainAttractions || dest.highlights || []).join(', '),
      suggestedActivitiesRaw: (dest.suggestedActivities || []).join(', '),
      nearbyDestinationsRaw: (dest.nearbyDestinations || []).join(', '),
      imageUrl: dest.images && dest.images[0]?.url ? dest.images[0].url : '',
      imageCaption: dest.images && dest.images[0]?.caption ? dest.images[0].caption : ''
    });
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
    this.editingDestination.set(null);
  }

  saveDestination(): void {
    if (this.destForm.invalid) return;

    this.isSaving.set(true);
    const formVals = this.destForm.value;

    const payload: Partial<Destination> = {
      name: formVals.name.trim(),
      category: formVals.category,
      tagline: formVals.tagline.trim(),
      shortDescription: formVals.shortDescription?.trim(),
      description: formVals.description?.trim(),
      historyOrGeography: formVals.historyOrGeography?.trim(),
      bestTimeToVisit: formVals.bestTimeToVisit?.trim(),
      entryFee: formVals.entryFee?.trim(),
      timings: formVals.timings?.trim(),
      rating: Number(formVals.rating),
      featured: Boolean(formVals.featured),
      location: {
        district: formVals.district?.trim(),
        state: 'Gujarat'
      },
      mainAttractions: formVals.mainAttractionsRaw
        ? formVals.mainAttractionsRaw.split(',').map((s: string) => s.trim()).filter(Boolean)
        : [],
      suggestedActivities: formVals.suggestedActivitiesRaw
        ? formVals.suggestedActivitiesRaw.split(',').map((s: string) => s.trim()).filter(Boolean)
        : [],
      nearbyDestinations: formVals.nearbyDestinationsRaw
        ? formVals.nearbyDestinationsRaw.split(',').map((s: string) => s.trim()).filter(Boolean)
        : [],
      images: [
        {
          url: formVals.imageUrl.trim(),
          caption: formVals.imageCaption?.trim() || formVals.name.trim(),
          isPrimary: true
        }
      ]
    };

    const currentEditing = this.editingDestination();
    if (currentEditing) {
      this.destinationService.updateDestination(currentEditing._id, payload).subscribe({
        next: (res) => {
          this.isSaving.set(false);
          this.toastService.success(`"${payload.name}" updated successfully`);
          this.closeModal();
          this.loadDestinations();
        },
        error: (err) => {
          this.isSaving.set(false);
          this.toastService.error(err.error?.message || 'Failed to update destination');
        }
      });
    } else {
      this.destinationService.createDestination(payload).subscribe({
        next: (res) => {
          this.isSaving.set(false);
          this.toastService.success(`"${payload.name}" created successfully`);
          this.closeModal();
          this.loadDestinations();
        },
        error: (err) => {
          this.isSaving.set(false);
          this.toastService.error(err.error?.message || 'Failed to create destination');
        }
      });
    }
  }

  confirmDelete(dest: Destination): void {
    if (confirm(`Are you sure you want to delete destination "${dest.name}"?`)) {
      this.destinationService.deleteDestination(dest._id).subscribe({
        next: () => {
          this.toastService.success(`"${dest.name}" deleted successfully`);
          this.destinations.update(list => list.filter(d => d._id !== dest._id));
        },
        error: (err) => {
          this.toastService.error(err.error?.message || 'Failed to delete destination');
        }
      });
    }
  }

  onImgError(event: Event): void {
    const el = event.target as HTMLImageElement;
    if (el && !el.dataset['fallbackApplied']) {
      el.dataset['fallbackApplied'] = 'true';
      el.src = this.fallbackImg;
    }
  }
}
