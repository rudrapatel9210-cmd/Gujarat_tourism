import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { PackageService } from '../../../core/services/package.service';
import { AdminService } from '../../../core/services/admin.service';
import { ToastService } from '../../../core/services/toast.service';
import { TourPackage } from '../../../core/models/package.model';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';
import { MISSING_DESTINATION_IMAGE_PLACEHOLDER } from '../../../core/constants/destination-images';

@Component({
  selector: 'app-admin-packages',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, ReactiveFormsModule, AdminNavComponent],
  template: `
    <app-admin-nav></app-admin-nav>
    <div class="admin-packages-page">
      <div class="container">
        <!-- Header -->
        <div class="page-header">
          <div>
            <span class="badge badge-navy">Admin Inventory</span>
            <h2>Tour Packages Management</h2>
            <p>Create, update, configure pricing tiers, and toggle package availability.</p>
          </div>
          <button (click)="openCreateModal()" class="btn btn-primary">
            + Create New Package
          </button>
        </div>

        <!-- Table Card -->
        <div class="table-card">
          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Package Name</th>
                  <th>Category</th>
                  <th>Duration</th>
                  <th>Budget Tier</th>
                  <th>3-Star Tier</th>
                  <th>4-Star Tier</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let pkg of packages()">
                  <td>
                    <strong>{{ pkg.name }}</strong>
                    <small class="slug-text">/packages/{{ pkg.slug }}</small>
                  </td>
                  <td><span class="badge badge-gold">{{ pkg.category }}</span></td>
                  <td>{{ pkg.durationText }}</td>
                  <td>₹{{ pkg.accommodationTiers?.budget?.price?.toLocaleString('en-IN') }}</td>
                  <td><strong>₹{{ pkg.accommodationTiers?.threeStar?.price?.toLocaleString('en-IN') }}</strong></td>
                  <td>₹{{ pkg.accommodationTiers?.fourStar?.price?.toLocaleString('en-IN') }}</td>
                  <td>
                    <button 
                      (click)="toggleAvailability(pkg)" 
                      class="badge" 
                      [class.badge-success]="pkg.availability" 
                      [class.badge-danger]="!pkg.availability"
                      style="cursor: pointer; border: none;"
                    >
                      {{ pkg.availability ? 'Active' : 'Disabled' }}
                    </button>
                  </td>
                  <td>
                    <div class="action-btn-group">
                      <button (click)="openEditModal(pkg)" class="edit-btn">Edit</button>
                      <button (click)="deletePackage(pkg)" class="del-btn">Delete</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Create / Edit Package Modal -->
        <div class="modal-backdrop" *ngIf="showModal()">
          <div class="modal-dialog modal-lg">
            <div class="modal-header">
              <h4>{{ isEditing() ? 'Edit Tour Package' : 'Create New Tour Package' }}</h4>
              <button (click)="closeModal()" class="close-btn">×</button>
            </div>
            <form [formGroup]="packageForm" (ngSubmit)="onSavePackage()">
              <div class="modal-body">
                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Package Name *</label>
                    <input type="text" formControlName="name" class="form-control" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Category *</label>
                    <select formControlName="category" class="form-control">
                      <option value="Heritage Sites">Heritage Sites</option>
                      <option value="Religious Sites">Religious Sites</option>
                      <option value="Sanctuaries">Sanctuaries / Flora & Fauna</option>
                      <option value="Beaches">Beaches & Coastal</option>
                      <option value="UNESCO World Heritage">UNESCO World Heritage</option>
                      <option value="Indus Valley Civilization">Indus Valley Civilization</option>
                      <option value="Golden Triangle of Gujarat">Golden Triangle of Gujarat</option>
                    </select>
                  </div>
                </div>

                <div class="form-row">
                  <div class="form-group">
                    <label class="form-label">Duration Days *</label>
                    <input type="number" formControlName="durationDays" min="1" class="form-control" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Duration Nights *</label>
                    <input type="number" formControlName="durationNights" min="0" class="form-control" />
                  </div>
                  <div class="form-group">
                    <label class="form-label">Duration Label *</label>
                    <input type="text" formControlName="durationText" placeholder="e.g. 5 Days / 4 Nights" class="form-control" />
                  </div>
                </div>

                <!-- Accommodation Tiers -->
                <div class="form-sub-box" formGroupName="accommodationTiers">
                  <span class="sub-box-title">Accommodation Class Pricing (₹ INR per person)</span>
                  <div class="form-row">
                    <div class="form-group" formGroupName="budget">
                      <label class="form-label">Standard (2-Star) Price *</label>
                      <input type="number" formControlName="price" class="form-control" />
                    </div>
                    <div class="form-group" formGroupName="threeStar">
                      <label class="form-label">3-Star Premium Deluxe Price *</label>
                      <input type="number" formControlName="price" class="form-control" />
                    </div>
                    <div class="form-group" formGroupName="fourStar">
                      <label class="form-label">4-Star Royal Luxury Price *</label>
                      <input type="number" formControlName="price" class="form-control" />
                    </div>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Package Description *</label>
                  <textarea formControlName="description" rows="3" class="form-control"></textarea>
                </div>

                <div class="form-group">
                  <label class="form-label">Image URL *</label>
                  <input type="text" formControlName="primaryImage" placeholder="/assets/destinations/..." class="form-control" />
                </div>
              </div>

              <div class="modal-footer">
                <button type="button" (click)="closeModal()" class="btn btn-outline btn-sm">Cancel</button>
                <button type="submit" [disabled]="isSaving()" class="btn btn-primary btn-sm">
                  {{ isSaving() ? 'Saving...' : 'Save Package' }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-packages-page {
      padding: 3rem 1.5rem 5rem;
      background: var(--color-gray-50);
      min-height: 85vh;
    }
    .page-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
      flex-wrap: wrap;
      gap: 1.5rem;
    }
    .page-header h2 { font-size: 2rem; color: var(--color-navy); margin: 0.35rem 0; }
    .table-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--color-gray-200);
    }
    .table-responsive { overflow-x: auto; }
    .data-table { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
    .data-table th, .data-table td { padding: 0.85rem 1rem; text-align: left; border-bottom: 1px solid var(--color-gray-200); }
    .data-table th { background: var(--color-gray-50); font-weight: 700; color: var(--color-navy); font-size: 0.75rem; text-transform: uppercase; }
    .slug-text { display: block; font-size: 0.75rem; color: var(--color-gray-500); }
    .action-btn-group { display: flex; gap: 0.5rem; }
    .edit-btn { background: none; border: none; color: var(--color-navy); font-weight: 700; cursor: pointer; }
    .del-btn { background: none; border: none; color: var(--color-danger); font-weight: 700; cursor: pointer; }

    /* MODAL */
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(7, 11, 25, 0.75);
      backdrop-filter: blur(4px); z-index: 9999; display: flex; align-items: center; justify-content: center; padding: 1.5rem;
    }
    .modal-dialog {
      background: var(--color-white); border-radius: var(--radius-xl); max-width: 600px; width: 100%; box-shadow: var(--shadow-luxury); max-height: 90vh; overflow-y: auto;
    }
    .modal-lg { max-width: 760px; }
    .modal-header { padding: 1.25rem 1.75rem; border-bottom: 1px solid var(--color-gray-200); display: flex; justify-content: space-between; align-items: center; }
    .close-btn { background: none; border: none; font-size: 1.5rem; cursor: pointer; }
    .modal-body { padding: 1.75rem; }
    .modal-footer { padding: 1rem 1.75rem; border-top: 1px solid var(--color-gray-200); display: flex; justify-content: flex-end; gap: 0.75rem; }
    .form-row { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1rem; }
    .form-sub-box { background: var(--color-gray-50); border: 1px solid var(--color-gray-200); padding: 1rem; border-radius: var(--radius-md); margin-bottom: 1.25rem; }
    .sub-box-title { font-size: 0.8rem; font-weight: 700; color: var(--color-navy); text-transform: uppercase; display: block; margin-bottom: 0.75rem; }
  `]
})
export class AdminPackagesComponent implements OnInit {
  private packageService = inject(PackageService);
  private adminService = inject(AdminService);
  private fb = inject(FormBuilder);
  private toast = inject(ToastService);

  packages = signal<TourPackage[]>([]);
  showModal = signal<boolean>(false);
  isEditing = signal<boolean>(false);
  isSaving = signal<boolean>(false);
  currentEditId: string | null = null;

  packageForm!: FormGroup;

  ngOnInit(): void {
    this.initForm();
    this.loadPackages();
  }

  initForm(): void {
    this.packageForm = this.fb.group({
      name: ['', [Validators.required]],
      category: ['Heritage Sites', [Validators.required]],
      durationDays: [5, [Validators.required]],
      durationNights: [4, [Validators.required]],
      durationText: ['5 Days / 4 Nights', [Validators.required]],
      description: ['', [Validators.required]],
      primaryImage: [MISSING_DESTINATION_IMAGE_PLACEHOLDER, [Validators.required]],
      accommodationTiers: this.fb.group({
        budget: this.fb.group({
          price: [18999, [Validators.required]],
          hotelType: ['Standard 2-Star Lodges']
        }),
        threeStar: this.fb.group({
          price: [24999, [Validators.required]],
          hotelType: ['3-Star Premium Deluxe Hotels']
        }),
        fourStar: this.fb.group({
          price: [34999, [Validators.required]],
          hotelType: ['4-Star Luxury Heritage Resorts']
        })
      })
    });
  }

  loadPackages(): void {
    this.packageService.getPackages({ limit: 50 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.packages.set(res.packages);
        }
      }
    });
  }

  openCreateModal(): void {
    this.isEditing.set(false);
    this.currentEditId = null;
    this.initForm();
    this.showModal.set(true);
  }

  openEditModal(pkg: TourPackage): void {
    this.isEditing.set(true);
    this.currentEditId = pkg._id;
    this.packageForm.patchValue({
      name: pkg.name,
      category: pkg.category,
      durationDays: pkg.durationDays,
      durationNights: pkg.durationNights,
      durationText: pkg.durationText,
      description: pkg.description,
      primaryImage: pkg.images && pkg.images[0] ? pkg.images[0] : '',
      accommodationTiers: {
        budget: {
          price: pkg.accommodationTiers?.budget?.price || 15000,
          hotelType: pkg.accommodationTiers?.budget?.hotelType || 'Standard 2-Star'
        },
        threeStar: {
          price: pkg.accommodationTiers?.threeStar?.price || 20000,
          hotelType: pkg.accommodationTiers?.threeStar?.hotelType || '3-Star Premium Deluxe'
        },
        fourStar: {
          price: pkg.accommodationTiers?.fourStar?.price || 30000,
          hotelType: pkg.accommodationTiers?.fourStar?.hotelType || '4-Star Luxury Heritage'
        }
      }
    });
    this.showModal.set(true);
  }

  closeModal(): void {
    this.showModal.set(false);
  }

  toggleAvailability(pkg: TourPackage): void {
    const updated = !pkg.availability;
    this.adminService.updatePackage(pkg._id, { availability: updated }).subscribe({
      next: () => {
        this.toast.success(`Package status updated to ${updated ? 'Active' : 'Disabled'}`);
        this.loadPackages();
      }
    });
  }

  deletePackage(pkg: TourPackage): void {
    if (confirm(`Are you sure you want to delete package: "${pkg.name}"?`)) {
      this.adminService.deletePackage(pkg._id).subscribe({
        next: () => {
          this.toast.success('Package deleted successfully');
          this.loadPackages();
        }
      });
    }
  }

  onSavePackage(): void {
    if (this.packageForm.invalid) {
      this.toast.error('Please complete all required fields.');
      return;
    }

    this.isSaving.set(true);
    const formVal = this.packageForm.value;
    const payload = {
      ...formVal,
      price: formVal.accommodationTiers.budget.price,
      images: [formVal.primaryImage]
    };

    if (this.isEditing() && this.currentEditId) {
      this.adminService.updatePackage(this.currentEditId, payload).subscribe({
        next: () => {
          this.isSaving.set(false);
          this.toast.success('Package updated successfully');
          this.closeModal();
          this.loadPackages();
        },
        error: () => this.isSaving.set(false)
      });
    } else {
      this.adminService.createPackage(payload).subscribe({
        next: () => {
          this.isSaving.set(false);
          this.toast.success('Package created successfully');
          this.closeModal();
          this.loadPackages();
        },
        error: () => this.isSaving.set(false)
      });
    }
  }
}
