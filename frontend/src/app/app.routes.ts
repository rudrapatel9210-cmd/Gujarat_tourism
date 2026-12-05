import { Routes } from '@angular/router';
import { authGuard, adminGuard } from './core/guards/auth.guard';

export const routes: Routes = [
  // Public Tourism Pages
  {
    path: '',
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.component').then(m => m.AboutComponent)
  },
  {
    path: 'destinations',
    loadComponent: () => import('./features/destinations/destinations-list/destinations-list.component').then(m => m.DestinationsListComponent)
  },
  {
    path: 'destinations/category/:categorySlug',
    loadComponent: () => import('./features/destinations/category-detail/category-detail.component').then(m => m.CategoryDetailComponent)
  },
  {
    path: 'category/:categorySlug',
    loadComponent: () => import('./features/destinations/category-detail/category-detail.component').then(m => m.CategoryDetailComponent)
  },
  {
    path: 'destinations/:slug',
    loadComponent: () => import('./features/destinations/destination-detail/destination-detail.component').then(m => m.DestinationDetailComponent)
  },
  {
    path: 'packages',
    loadComponent: () => import('./features/packages/packages-list/packages-list.component').then(m => m.PackagesListComponent)
  },
  {
    path: 'packages/:slug',
    loadComponent: () => import('./features/packages/package-detail/package-detail.component').then(m => m.PackageDetailComponent)
  },
  {
    path: 'plan-trip',
    loadComponent: () => import('./features/plan-trip/plan-trip.component').then(m => m.PlanTripComponent)
  },
  {
    path: 'cuisine',
    loadComponent: () => import('./features/cuisine/cuisine.component').then(m => m.CuisineComponent)
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent)
  },

  // Authentication Pages
  {
    path: 'auth/login',
    loadComponent: () => import('./features/auth/login/login.component').then(m => m.LoginComponent)
  },
  {
    path: 'auth/register',
    loadComponent: () => import('./features/auth/register/register.component').then(m => m.RegisterComponent)
  },
  {
    path: 'auth/verify-email',
    loadComponent: () => import('./features/auth/verify-email/verify-email.component').then(m => m.VerifyEmailComponent)
  },
  {
    path: 'verify-email',
    loadComponent: () => import('./features/auth/verify-email/verify-email.component').then(m => m.VerifyEmailComponent)
  },
  {
    path: 'auth/forgot-password',
    loadComponent: () => import('./features/auth/forgot-password/forgot-password.component').then(m => m.ForgotPasswordComponent)
  },

  // Protected Booking Flow
  {
    path: 'booking/create/:packageId',
    canActivate: [authGuard],
    loadComponent: () => import('./features/booking/booking-create/booking-create.component').then(m => m.BookingCreateComponent)
  },
  {
    path: 'booking/confirmation/:idOrRef',
    canActivate: [authGuard],
    loadComponent: () => import('./features/booking/booking-confirmation/booking-confirmation.component').then(m => m.BookingConfirmationComponent)
  },

  // Protected User Area
  {
    path: 'profile',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/user-profile/user-profile.component').then(m => m.UserProfileComponent)
  },
  {
    path: 'my-bookings',
    canActivate: [authGuard],
    loadComponent: () => import('./features/profile/my-bookings/my-bookings.component').then(m => m.MyBookingsComponent)
  },

  // Protected Admin Console
  {
    path: 'admin',
    redirectTo: 'admin/dashboard',
    pathMatch: 'full'
  },
  {
    path: 'admin/dashboard',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent)
  },
  {
    path: 'admin/destinations',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-destinations/admin-destinations.component').then(m => m.AdminDestinationsComponent)
  },
  {
    path: 'admin/packages',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-packages/admin-packages.component').then(m => m.AdminPackagesComponent)
  },
  {
    path: 'admin/bookings',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-bookings/admin-bookings.component').then(m => m.AdminBookingsComponent)
  },
  {
    path: 'admin/customers',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-customers/admin-customers.component').then(m => m.AdminCustomersComponent)
  },
  {
    path: 'admin/enquiries',
    canActivate: [adminGuard],
    loadComponent: () => import('./features/admin/admin-enquiries/admin-enquiries.component').then(m => m.AdminEnquiriesComponent)
  },

  // Fallback
  {
    path: '**',
    redirectTo: ''
  }
];
