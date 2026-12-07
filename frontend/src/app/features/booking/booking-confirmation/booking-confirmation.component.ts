import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { BookingService } from '../../../core/services/booking.service';
import { ToastService } from '../../../core/services/toast.service';
import { Booking } from '../../../core/models/booking.model';

@Component({
  selector: 'app-booking-confirmation',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <div class="confirmation-page" *ngIf="booking() as b; else loadingTpl">
      
      <!-- ============================================================== -->
      <!-- SCREEN ONLY: Success Confirmation Top Banner & Quick Controls   -->
      <!-- ============================================================== -->
      <div class="screen-controls-wrapper no-print">
        <div class="container">
          <div class="success-top-card">
            <div class="success-icon-badge">✓</div>
            <div class="success-text-col">
              <span class="top-tag">Official Gujarat Tourism Reservation</span>
              <h1 class="main-heading">Booking Confirmed Successfully!</h1>
              <p class="ref-sub">
                Reference ID: <strong class="ref-pill">{{ b.bookingReference }}</strong> 
                • Issued to: <strong>{{ b.contactInfo?.contactName }}</strong>
              </p>
            </div>
            <div class="success-quick-actions">
              <!-- If UNPAID, show prominent Pay Online button -->
              <button 
                *ngIf="b.paymentStatus === 'unpaid' && b.bookingStatus !== 'cancelled'" 
                (click)="openPaymentModal()" 
                class="btn btn-payment-cta"
              >
                💳 Pay Online Now (₹{{ b.totalAmount?.toLocaleString('en-IN') }})
              </button>

              <button (click)="printVoucher()" class="btn btn-navy print-btn">
                🖨️ Print / Save Voucher
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- ============================================================== -->
      <!-- OFFICIAL TRAVEL VOUCHER & BOARDING PASS (SCREEN + A4 PRINT)     -->
      <!-- ============================================================== -->
      <div class="container">
        <div class="official-voucher-document" id="printableVoucher">

          <!-- TCGL Official Header (Emblem, Title, Barcode) -->
          <div class="doc-header">
            <div class="tcgl-brand">
              <div class="brand-crest">
                <img
                  src="/assets/logo/gujarat-tourism-logo.png"
                  alt="Gujarat Tourism Official Logo"
                  class="crest-logo"
                />
              </div>
              <div class="brand-text">
                <h2 class="org-title">TOURISM CORPORATION OF GUJARAT LIMITED</h2>
                <p class="org-sub">A Government of Gujarat Undertaking • Udyog Bhavan, Gandhinagar</p>
                <span class="voucher-title-pill">OFFICIAL PASSENGER TRAVEL E-VOUCHER & CONFIRMATION SLIP</span>
              </div>
            </div>

            <div class="doc-stamp-box">
              <div class="barcode-simulation">
                <span class="barcode-lines">||||| | |||| || |||||| | ||||| |||</span>
                <span class="barcode-ref">{{ b.bookingReference }}</span>
              </div>
              <div class="stamp-pill" [class.paid-stamp]="b.paymentStatus === 'paid'" [class.unpaid-stamp]="b.paymentStatus === 'unpaid'">
                {{ b.paymentStatus === 'paid' ? 'PAID & VERIFIED' : 'CONFIRMED (PAY ON ARRIVAL)' }}
              </div>
            </div>
          </div>

          <!-- Quick Metadata Ribbon -->
          <div class="meta-strip">
            <div class="meta-cell">
              <span class="cell-label">BOOKING REFERENCE:</span>
              <strong class="cell-val text-primary">{{ b.bookingReference }}</strong>
            </div>
            <div class="meta-cell">
              <span class="cell-label">DEPARTURE DATE:</span>
              <strong class="cell-val">📅 {{ b.travelDate | date:'fullDate' }}</strong>
            </div>
            <div class="meta-cell">
              <span class="cell-label">PASSENGERS:</span>
              <strong class="cell-val">👥 {{ b.travellerCount }} Travellers ({{ getRoomCount(b.travellerCount) }} Room/s)</strong>
            </div>
            <div class="meta-cell">
              <span class="cell-label">RESERVATION STATUS:</span>
              <strong class="cell-val text-success">CONFIRMED</strong>
            </div>
          </div>

          <!-- Section 1: Tour Package & Accommodation Details -->
          <div class="doc-section">
            <h4 class="doc-sec-heading">1. Tour Package & Itinerary Details</h4>
            <div class="package-info-grid">
              <div class="pkg-main-info">
                <h3 class="pkg-title">{{ b.packageSnapshot?.name }}</h3>
                <p class="pkg-meta-tags">
                  <span class="badge badge-gold">{{ b.packageSnapshot?.category }}</span>
                  <span class="badge badge-outline">⏱️ {{ b.packageSnapshot?.durationText }}</span>
                  <span class="badge badge-outline">📍 {{ b.packageSnapshot?.hotelType }}</span>
                </p>
                <p class="pkg-notes">
                  Includes dedicated AC sightseeing vehicle, certified bilingual Gujarat Tourism tour escort, toll taxes, and monument entrance permissions.
                </p>
              </div>

              <div class="stay-spec-box">
                <div class="spec-row">
                  <span>Selected Tier:</span>
                  <strong>{{ getAccommodationTierName(b.packageSnapshot?.accommodationTier) }}</strong>
                </div>
                <div class="spec-row">
                  <span>Hotel Type:</span>
                  <span>{{ b.packageSnapshot?.hotelType }}</span>
                </div>
                <div class="spec-row">
                  <span>Meal Inclusions:</span>
                  <span>Daily Breakfast & Dinner</span>
                </div>
                <div class="spec-row">
                  <span>Reporting Time:</span>
                  <strong>07:30 AM (At Departure Point)</strong>
                </div>
              </div>
            </div>
          </div>

          <!-- Section 2: Registered Passenger Manifest Table -->
          <div class="doc-section">
            <div class="sec-heading-row">
              <h4 class="doc-sec-heading">2. Registered Passenger Manifest ({{ b.travellerCount }} Passengers)</h4>
              <small class="heading-note">Govt. Photo ID required at hotel check-in and monument entry gates</small>
            </div>

            <div class="manifest-table-wrap">
              <table class="manifest-table">
                <thead>
                  <tr>
                    <th style="width: 45px;">#</th>
                    <th>Passenger Full Name</th>
                    <th style="width: 80px;">Age</th>
                    <th style="width: 90px;">Gender</th>
                    <th>Meal Preference</th>
                    <th>ID Document Type</th>
                  </tr>
                </thead>
                <tbody>
                  <tr *ngFor="let t of b.travellers; let i = index">
                    <td class="text-center font-bold">{{ i + 1 }}</td>
                    <td>
                      <strong>{{ t.fullName }}</strong>
                      <span *ngIf="i === 0" class="lead-badge">(Primary Lead Traveller)</span>
                    </td>
                    <td>{{ t.age }} Yrs</td>
                    <td>{{ t.gender }}</td>
                    <td>{{ getMealPreference(t) }}</td>
                    <td>{{ t.idProofType || 'Aadhaar / Passport' }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Section 3: Billing & Payment Accounts Statement -->
          <div class="doc-section billing-section">
            <div class="billing-grid">
              
              <!-- Left Column: Communication & Contact -->
              <div class="billing-col-left">
                <h4 class="doc-sec-heading">3. Booking Communication</h4>
                <div class="contact-box">
                  <div class="contact-row">
                    <span>Contact Person:</span>
                    <strong>{{ b.contactInfo?.contactName }}</strong>
                  </div>
                  <div class="contact-row">
                    <span>Email Address:</span>
                    <strong>{{ b.contactInfo?.contactEmail }}</strong>
                  </div>
                  <div class="contact-row">
                    <span>Mobile Number:</span>
                    <strong>{{ b.contactInfo?.contactPhone }}</strong>
                  </div>
                  <div class="contact-row" *ngIf="b.specialRequests">
                    <span>Special Requests:</span>
                    <em>"{{ b.specialRequests }}"</em>
                  </div>
                </div>

                <!-- Payment Status Notice / Receipt -->
                <div class="payment-receipt-box" [class.is-paid]="b.paymentStatus === 'paid'">
                  <div class="receipt-header">
                    <span class="receipt-title">Payment Settlement Status:</span>
                    <strong class="receipt-status-pill" [class.status-paid]="b.paymentStatus === 'paid'">
                      {{ b.paymentStatus === 'paid' ? 'PAID IN FULL (VERIFIED)' : 'PAY ON ARRIVAL / UNPAID' }}
                    </strong>
                  </div>

                  <div *ngIf="b.paymentStatus === 'paid'" class="receipt-meta">
                    <p>✅ <strong>Transaction ID:</strong> {{ b.paymentDetails?.paymentId || 'PAY_GUJ_ONLINE' }}</p>
                    <p>🏦 <strong>Provider / Gateway:</strong> {{ b.paymentDetails?.provider || 'Official TCGL Payment Gateway' }}</p>
                    <p>🕒 <strong>Paid On:</strong> {{ (b.paymentDetails?.paidAt || b.createdAt) | date:'medium' }}</p>
                  </div>

                  <div *ngIf="b.paymentStatus === 'unpaid'" class="receipt-meta unpaid-notice">
                    <p>ℹ️ <strong>Pay on Arrival Option Active:</strong> You can pay the total amount of ₹{{ b.totalAmount?.toLocaleString('en-IN') }} at the TCGL Gandhinagar/Ahmedabad departure desk via UPI, Cash, or Card before boarding.</p>
                  </div>
                </div>
              </div>

              <!-- Right Column: Price Calculation Box -->
              <div class="billing-col-right">
                <h4 class="doc-sec-heading">4. Fare Calculation Statement</h4>
                <div class="fare-statement-card">
                  <div class="fare-line">
                    <span>Package Base Rate:</span>
                    <span>₹{{ b.packageSnapshot?.unitPrice?.toLocaleString('en-IN') }} / person</span>
                  </div>
                  <div class="fare-line">
                    <span>Total Passengers:</span>
                    <strong>× {{ b.travellerCount }}</strong>
                  </div>
                  <div class="fare-line">
                    <span>Gross Subtotal:</span>
                    <span>₹{{ b.subtotal?.toLocaleString('en-IN') }}</span>
                  </div>
                  <div class="fare-line">
                    <span>Govt Tourism GST (5%):</span>
                    <span>₹{{ b.taxAmount?.toLocaleString('en-IN') }}</span>
                  </div>
                  <div class="fare-line fare-divider"></div>
                  <div class="fare-line total-fare-line">
                    <div>
                      <strong class="total-label">Total Amount:</strong>
                      <small class="total-sub">Govt GST Included</small>
                    </div>
                    <strong class="total-number">₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong>
                  </div>
                </div>
              </div>

            </div>
          </div>

          <!-- Section 4: Cancellation Policy & Passenger Notice -->
          <div class="doc-section policy-section">
            <h4 class="doc-sec-heading">5. Standard Terms & Cancellation Policy</h4>
            <div class="policy-callout">
              <p>
                • <strong>Cancellation Policy:</strong> Free cancellation is supported up to 7 days prior to departure. Cancellations requested within 7 days of scheduled departure are subject to a mandatory <strong>20% administrative deduction</strong> under Gujarat Tourism booking regulations.
              </p>
              <p>
                • <strong>Luggage & Safety:</strong> 1 standard check-in suitcase + 1 hand luggage per traveller permitted on sightseeing coaches. Alcohol consumption is prohibited by law across Gujarat.
              </p>
              <p>
                • <strong>Official 24/7 Helpline:</strong> Toll-Free <strong>1800-200-5080</strong> • Email: <strong>helpdesk&#64;gujarattourism.gov.in</strong>
              </p>
            </div>
          </div>

          <!-- Official Document Footer & Authorization Stamp -->
          <div class="doc-footer">
            <div class="footer-sign-col">
              <span class="sign-caption">System Generated Official E-Voucher</span>
              <span class="sign-timestamp">Validated on {{ today | date:'medium' }}</span>
              <p class="sign-disclaimer">Physical signature not required. Present this document on mobile or paper at check-in.</p>
            </div>

            <div class="official-seal-col">
              <div class="circular-seal" [class.seal-paid]="b.paymentStatus === 'paid'">
                <div class="seal-inner">
                  <span class="seal-top">GOVT OF GUJARAT</span>
                  <span class="seal-center">TCGL</span>
                  <span class="seal-bottom">{{ b.paymentStatus === 'paid' ? 'PAID & VERIFIED' : 'APPROVED' }}</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        <!-- Screen Bottom Action Buttons -->
        <div class="voucher-actions-footer no-print">
          <button 
            *ngIf="b.paymentStatus === 'unpaid' && b.bookingStatus !== 'cancelled'" 
            (click)="openPaymentModal()" 
            class="btn btn-payment-cta btn-lg"
          >
            💳 Pay Online Now (₹{{ b.totalAmount?.toLocaleString('en-IN') }})
          </button>
          <button (click)="printVoucher()" class="btn btn-navy btn-lg">
            🖨️ Print / Download Travel Voucher
          </button>
          <a routerLink="/my-bookings" class="btn btn-outline btn-lg">
            My Bookings List →
          </a>
          <a routerLink="/packages" class="btn btn-outline btn-lg">
            Explore More Packages
          </a>
        </div>
      </div>

      <!-- ============================================================== -->
      <!-- PAYMENT GATEWAY MODAL (SIMULATED INTERACTIVE PAYMENT ENGINE)    -->
      <!-- ============================================================== -->
      <div class="payment-modal-backdrop no-print" *ngIf="showPaymentModal()" (click)="closePaymentModal()">
        <div class="payment-modal-dialog" (click)="$event.stopPropagation()">
          
          <div class="modal-header">
            <div class="gateway-branding">
              <span class="gateway-icon">🔒</span>
              <div>
                <h3 class="gateway-title">Gujarat Tourism Official Payment Gateway</h3>
                <p class="gateway-sub">256-Bit SSL Encrypted • PCI-DSS Certified</p>
              </div>
            </div>
            <button type="button" class="close-btn" (click)="closePaymentModal()">✕</button>
          </div>

          <div class="modal-body">
            
            <!-- Order Snapshot -->
            <div class="order-summary-pill">
              <div class="pill-col">
                <span class="pill-lbl">Tour Package:</span>
                <strong class="pill-val">{{ b.packageSnapshot?.name }}</strong>
              </div>
              <div class="pill-col text-right">
                <span class="pill-lbl">Total Payable:</span>
                <strong class="pill-amount">₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong>
              </div>
            </div>

            <!-- Payment Method Tabs -->
            <div class="payment-tabs">
              <button 
                type="button" 
                class="tab-btn" 
                [class.active]="activePaymentTab() === 'upi'"
                (click)="activePaymentTab.set('upi')"
              >
                <span class="tab-icon">📱</span>
                <span>UPI & QR</span>
              </button>
              <button 
                type="button" 
                class="tab-btn" 
                [class.active]="activePaymentTab() === 'card'"
                (click)="activePaymentTab.set('card')"
              >
                <span class="tab-icon">💳</span>
                <span>Debit / Credit Card</span>
              </button>
              <button 
                type="button" 
                class="tab-btn" 
                [class.active]="activePaymentTab() === 'netbanking'"
                (click)="activePaymentTab.set('netbanking')"
              >
                <span class="tab-icon">🏦</span>
                <span>Net Banking</span>
              </button>
            </div>

            <!-- TAB 1: UPI & QR CODE -->
            <div class="tab-content" *ngIf="activePaymentTab() === 'upi'">
              <div class="upi-pay-box">
                <div class="qr-col">
                  <div class="qr-frame">
                    <!-- High quality SVG QR simulation -->
                    <svg viewBox="0 0 160 160" class="qr-svg">
                      <rect width="160" height="160" fill="white" />
                      <!-- QR Corners -->
                      <rect x="10" y="10" width="40" height="40" fill="#0F172A" />
                      <rect x="18" y="18" width="24" height="24" fill="white" />
                      <rect x="22" y="22" width="16" height="16" fill="#E8590C" />

                      <rect x="110" y="10" width="40" height="40" fill="#0F172A" />
                      <rect x="118" y="18" width="24" height="24" fill="white" />
                      <rect x="122" y="22" width="16" height="16" fill="#E8590C" />

                      <rect x="10" y="110" width="40" height="40" fill="#0F172A" />
                      <rect x="18" y="118" width="24" height="24" fill="white" />
                      <rect x="22" y="122" width="16" height="16" fill="#E8590C" />

                      <!-- Simulated QR Matrix -->
                      <g fill="#0F172A">
                        <rect x="60" y="15" width="8" height="8" /><rect x="75" y="15" width="8" height="8" /><rect x="90" y="15" width="8" height="8" />
                        <rect x="15" y="60" width="8" height="8" /><rect x="30" y="75" width="8" height="8" /><rect x="45" y="60" width="8" height="8" />
                        <rect x="65" y="65" width="30" height="30" fill="#E8590C" rx="4" />
                        <text x="80" y="85" font-size="14" fill="white" font-weight="bold" text-anchor="middle">₹</text>
                        <rect x="110" y="65" width="8" height="8" /><rect x="125" y="75" width="8" height="8" /><rect x="140" y="60" width="8" height="8" />
                        <rect x="60" y="115" width="8" height="8" /><rect x="75" y="130" width="8" height="8" /><rect x="90" y="115" width="8" height="8" />
                        <rect x="115" y="115" width="12" height="12" /><rect x="135" y="135" width="12" height="12" />
                      </g>
                    </svg>
                  </div>
                  <span class="scan-instruction">Scan with Google Pay, PhonePe, Paytm, or BHIM</span>
                </div>

                <div class="upi-input-col">
                  <label class="form-label">Or Enter Your Virtual Payment Address (UPI ID):</label>
                  <div class="upi-input-group">
                    <input 
                      type="text" 
                      [(ngModel)]="paymentData.upiId" 
                      placeholder="e.g. rudrapatel@oksbi" 
                      class="form-control"
                    />
                  </div>
                  <div class="supported-apps">
                    <span>Supported:</span>
                    <span class="app-chip">Google Pay</span>
                    <span class="app-chip">PhonePe</span>
                    <span class="app-chip">Paytm</span>
                    <span class="app-chip">BHIM</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- TAB 2: CREDIT / DEBIT CARD -->
            <div class="tab-content" *ngIf="activePaymentTab() === 'card'">
              <div class="card-form-grid">
                
                <div class="form-group full-width">
                  <label class="form-label">Card Number</label>
                  <div class="input-with-icon">
                    <input 
                      type="text" 
                      [(ngModel)]="paymentData.cardNumber" 
                      maxlength="19" 
                      class="form-control" 
                      placeholder="4532 8920 1145 9210"
                    />
                    <span class="card-type-logos">💳 Visa / RuPay / MC</span>
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Valid Thru (MM/YY)</label>
                  <input 
                    type="text" 
                    [(ngModel)]="paymentData.cardExpiry" 
                    maxlength="5" 
                    class="form-control" 
                    placeholder="08/28"
                  />
                </div>

                <div class="form-group">
                  <label class="form-label">CVV / CVC (3 Digits)</label>
                  <input 
                    type="password" 
                    [(ngModel)]="paymentData.cardCvv" 
                    maxlength="4" 
                    class="form-control" 
                    placeholder="•••"
                  />
                </div>

                <div class="form-group full-width">
                  <label class="form-label">Name on Card</label>
                  <input 
                    type="text" 
                    [(ngModel)]="paymentData.cardHolder" 
                    class="form-control" 
                    placeholder="e.g. Rudra Patel"
                  />
                </div>

              </div>
            </div>

            <!-- TAB 3: NET BANKING -->
            <div class="tab-content" *ngIf="activePaymentTab() === 'netbanking'">
              <label class="form-label">Select Your Banking Partner:</label>
              <div class="banks-grid">
                <button 
                  type="button" 
                  *ngFor="let bank of popularBanks" 
                  class="bank-chip" 
                  [class.active]="paymentData.bankName === bank.name"
                  (click)="paymentData.bankName = bank.name"
                >
                  <span class="bank-icon">{{ bank.icon }}</span>
                  <span class="bank-name">{{ bank.name }}</span>
                </button>
              </div>
            </div>

          </div>

          <!-- Modal Footer with Pay Button -->
          <div class="modal-footer">
            <button 
              type="button" 
              class="btn btn-outline" 
              (click)="closePaymentModal()"
              [disabled]="isProcessingPayment()"
            >
              Cancel
            </button>
            <button 
              type="button" 
              class="btn btn-payment-action" 
              (click)="submitPayment()"
              [disabled]="isProcessingPayment()"
            >
              <span *ngIf="!isProcessingPayment()">
                🔒 Confirm & Pay ₹{{ b.totalAmount?.toLocaleString('en-IN') }}
              </span>
              <span *ngIf="isProcessingPayment()" class="processing-spinner">
                Securing 3D-Secure Verification...
              </span>
            </button>
          </div>

        </div>
      </div>

    </div>

    <ng-template #loadingTpl>
      <div class="container section text-center" style="padding: 8rem 0;">
        <p>Retrieving official travel voucher...</p>
      </div>
    </ng-template>
  `,
  styles: [`
    /* ============================================================== */
    /* SCREEN-ONLY STYLES & LAYOUT                                    */
    /* ============================================================== */
    .confirmation-page {
      padding: 2.5rem 1rem 5rem;
      background: #f1f5f9;
      min-height: 100vh;
    }
    .container {
      max-width: 920px;
      margin: 0 auto;
    }

    .success-top-card {
      background: linear-gradient(135deg, #0F172A 0%, #1e3a5f 100%);
      color: #FFFFFF;
      border-radius: 16px;
      padding: 1.75rem 2rem;
      margin-bottom: 2rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
      box-shadow: 0 10px 25px -5px rgba(15, 23, 42, 0.25);
      flex-wrap: wrap;
    }
    .success-icon-badge {
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: #10B981;
      color: #FFFFFF;
      font-size: 1.8rem;
      font-weight: 900;
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 0 20px rgba(16, 185, 129, 0.4);
      flex-shrink: 0;
    }
    .success-text-col { flex: 1; min-width: 260px; }
    .top-tag {
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #E8590C;
      font-weight: 700;
    }
    .main-heading {
      font-size: 1.6rem;
      color: #FFFFFF;
      margin: 0.25rem 0;
      font-weight: 800;
    }
    .ref-sub { font-size: 0.9rem; color: #cbd5e1; margin: 0; }
    .ref-pill {
      background: #E8590C;
      color: #FFFFFF;
      padding: 2px 8px;
      border-radius: 4px;
      letter-spacing: 0.5px;
    }

    .success-quick-actions {
      display: flex;
      gap: 0.75rem;
      align-items: center;
      flex-wrap: wrap;
    }
    .btn-payment-cta {
      background: linear-gradient(135deg, #E8590C 0%, #ea580c 100%);
      color: #FFFFFF;
      font-weight: 800;
      padding: 0.75rem 1.25rem;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 14px rgba(232, 89, 12, 0.4);
      transition: all 0.2s ease;
    }
    .btn-payment-cta:hover {
      transform: translateY(-2px);
      box-shadow: 0 6px 18px rgba(232, 89, 12, 0.5);
    }
    .print-btn {
      background: #FFFFFF;
      color: #0F172A;
      font-weight: 700;
      padding: 0.75rem 1.25rem;
      border-radius: 8px;
      border: 1px solid #cbd5e1;
      cursor: pointer;
    }

    /* ============================================================== */
    /* OFFICIAL VOUCHER DOCUMENT STYLES (SCREEN & PRINT SHARED)        */
    /* ============================================================== */
    .official-voucher-document {
      background: #FFFFFF;
      border-radius: 12px;
      border: 1.5px solid #CBD5E1;
      padding: 2.25rem 2.5rem;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
    }

    /* Document Header */
    .doc-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-bottom: 1.25rem;
      border-bottom: 2px solid #0F172A;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .tcgl-brand {
      display: flex;
      align-items: center;
      gap: 1rem;
    }
    .brand-crest {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }
    .crest-logo {
      width: 56px;
      height: 56px;
      object-fit: contain;
      display: block;
    }
    .org-title {
      font-size: 1.15rem;
      font-weight: 800;
      color: #0F172A;
      letter-spacing: 0.5px;
      margin: 0;
    }
    .org-sub {
      font-size: 0.78rem;
      color: #64748B;
      margin: 2px 0 6px;
    }
    .voucher-title-pill {
      display: inline-block;
      font-size: 0.72rem;
      font-weight: 800;
      background: #FFF7ED;
      color: #E8590C;
      border: 1px solid #FDBA74;
      padding: 2px 8px;
      border-radius: 4px;
      letter-spacing: 0.5px;
    }

    .doc-stamp-box {
      text-align: right;
    }
    .barcode-simulation {
      font-family: monospace;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
    }
    .barcode-lines {
      font-size: 1.25rem;
      letter-spacing: 2px;
      color: #0F172A;
      line-height: 1;
    }
    .barcode-ref {
      font-size: 0.75rem;
      color: #64748B;
      letter-spacing: 1px;
    }
    .stamp-pill {
      display: inline-block;
      margin-top: 6px;
      font-size: 0.75rem;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 4px;
      text-transform: uppercase;
    }
    .paid-stamp {
      background: #ECFDF5;
      color: #047857;
      border: 1px solid #10B981;
    }
    .unpaid-stamp {
      background: #FEF3C7;
      color: #B45309;
      border: 1px solid #F59E0B;
    }

    /* Meta Strip */
    .meta-strip {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 0.75rem;
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      margin-bottom: 1.5rem;
    }
    .meta-cell { display: flex; flex-direction: column; }
    .cell-label {
      font-size: 0.65rem;
      font-weight: 700;
      color: #64748B;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .cell-val {
      font-size: 0.85rem;
      color: #0F172A;
      margin-top: 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .text-primary { color: #E8590C !important; }
    .text-success { color: #047857 !important; }

    /* Sections */
    .doc-section {
      margin-bottom: 1.5rem;
      padding-bottom: 1.25rem;
      border-bottom: 1px solid #E2E8F0;
    }
    .doc-sec-heading {
      font-size: 0.95rem;
      font-weight: 800;
      color: #0F172A;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      margin: 0 0 0.75rem;
    }
    .sec-heading-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
      margin-bottom: 0.75rem;
    }
    .heading-note { font-size: 0.75rem; color: #64748B; }

    /* Package Info Grid */
    .package-info-grid {
      display: grid;
      grid-template-columns: 1.6fr 1.2fr;
      gap: 1.5rem;
      background: #FAF8F5;
      padding: 1.25rem;
      border-radius: 8px;
      border: 1px solid #F1F5F9;
    }
    .pkg-title {
      font-size: 1.2rem;
      font-weight: 800;
      color: #0F172A;
      margin: 0 0 0.5rem;
    }
    .pkg-meta-tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 0.5rem;
    }
    .badge {
      display: inline-block;
      font-size: 0.72rem;
      padding: 2px 8px;
      border-radius: 4px;
      font-weight: 700;
    }
    .badge-gold { background: #E8590C; color: #FFFFFF; }
    .badge-outline { background: #FFFFFF; border: 1px solid #CBD5E1; color: #334155; }
    .pkg-notes {
      font-size: 0.8rem;
      color: #475569;
      line-height: 1.4;
      margin: 0;
    }

    .stay-spec-box {
      background: #FFFFFF;
      padding: 0.85rem 1rem;
      border-radius: 6px;
      border: 1px solid #E2E8F0;
      display: flex;
      flex-direction: column;
      gap: 0.4rem;
    }
    .spec-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.78rem;
      color: #475569;
    }
    .spec-row strong { color: #0F172A; }

    /* Manifest Table */
    .manifest-table-wrap {
      overflow-x: auto;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
    }
    .manifest-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.82rem;
      text-align: left;
    }
    .manifest-table th {
      background: #F1F5F9;
      color: #0F172A;
      font-weight: 700;
      padding: 8px 12px;
      border-bottom: 1.5px solid #CBD5E1;
      font-size: 0.75rem;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .manifest-table td {
      padding: 8px 12px;
      border-bottom: 1px solid #E2E8F0;
      color: #334155;
    }
    .manifest-table tbody tr:nth-child(even) {
      background: #F8FAFC;
    }
    .lead-badge {
      display: inline-block;
      font-size: 0.65rem;
      color: #E8590C;
      font-weight: 700;
      margin-left: 6px;
    }

    /* Billing Section */
    .billing-grid {
      display: grid;
      grid-template-columns: 1.2fr 1fr;
      gap: 1.5rem;
    }
    .contact-box {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 0.85rem 1rem;
      display: flex;
      flex-direction: column;
      gap: 0.35rem;
      margin-bottom: 1rem;
    }
    .contact-row {
      display: flex;
      justify-content: space-between;
      font-size: 0.8rem;
      color: #475569;
    }
    .contact-row strong { color: #0F172A; }

    .payment-receipt-box {
      background: #FFFBEB;
      border: 1px solid #FDE68A;
      border-radius: 6px;
      padding: 0.85rem 1rem;
    }
    .payment-receipt-box.is-paid {
      background: #ECFDF5;
      border-color: #A7F3D0;
    }
    .receipt-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.5rem;
    }
    .receipt-title { font-size: 0.75rem; font-weight: 700; color: #475569; text-transform: uppercase; }
    .receipt-status-pill {
      font-size: 0.72rem;
      padding: 2px 8px;
      border-radius: 4px;
      background: #FEF3C7;
      color: #92400E;
      font-weight: 800;
    }
    .status-paid {
      background: #D1FAE5 !important;
      color: #065F46 !important;
    }
    .receipt-meta p {
      margin: 2px 0;
      font-size: 0.78rem;
      color: #334155;
    }
    .unpaid-notice p {
      color: #92400E;
      line-height: 1.4;
      font-size: 0.78rem;
    }

    .fare-statement-card {
      background: #FAF8F5;
      border: 1px solid #E2E8F0;
      border-radius: 6px;
      padding: 1rem 1.25rem;
      display: flex;
      flex-direction: column;
      gap: 0.5rem;
    }
    .fare-line {
      display: flex;
      justify-content: space-between;
      font-size: 0.82rem;
      color: #475569;
    }
    .fare-divider {
      border-top: 1px dashed #CBD5E1;
      margin: 0.25rem 0;
    }
    .total-fare-line {
      align-items: baseline;
      padding-top: 0.25rem;
    }
    .total-label { font-size: 0.95rem; color: #0F172A; display: block; }
    .total-sub { font-size: 0.7rem; color: #64748B; }
    .total-number { font-size: 1.5rem; color: #0F172A; font-weight: 900; }

    /* Policy & Footer */
    .policy-callout {
      background: #F8FAFC;
      border-left: 3px solid #E8590C;
      padding: 0.75rem 1rem;
      border-radius: 4px;
    }
    .policy-callout p {
      margin: 0 0 0.35rem;
      font-size: 0.75rem;
      color: #475569;
      line-height: 1.4;
    }
    .policy-callout p:last-child { margin-bottom: 0; }

    .doc-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding-top: 1.25rem;
      margin-top: 1rem;
    }
    .sign-caption { font-size: 0.8rem; font-weight: 800; color: #0F172A; display: block; }
    .sign-timestamp { font-size: 0.72rem; color: #64748B; display: block; margin: 2px 0; }
    .sign-disclaimer { font-size: 0.7rem; color: #94A3B8; margin: 0; }

    .circular-seal {
      width: 82px;
      height: 82px;
      border-radius: 50%;
      border: 2px dashed #94A3B8;
      display: flex;
      align-items: center;
      justify-content: center;
      text-align: center;
      padding: 4px;
    }
    .seal-paid {
      border: 2.5px solid #10B981;
      color: #047857;
      background: #F0FDF4;
    }
    .seal-inner {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
    }
    .seal-top { font-size: 0.55rem; font-weight: 800; letter-spacing: 0.5px; }
    .seal-center { font-size: 0.85rem; font-weight: 900; letter-spacing: 1px; }
    .seal-bottom { font-size: 0.55rem; font-weight: 800; }

    /* Voucher Actions Footer */
    .voucher-actions-footer {
      display: flex;
      justify-content: center;
      gap: 1rem;
      flex-wrap: wrap;
      margin-top: 2rem;
    }
    .btn-lg {
      padding: 0.85rem 1.5rem;
      font-size: 0.95rem;
      font-weight: 700;
    }

    /* ============================================================== */
    /* PAYMENT MODAL (INTERACTIVE GATEWAY)                            */
    /* ============================================================== */
    .payment-modal-backdrop {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: rgba(15, 23, 42, 0.75);
      backdrop-filter: blur(4px);
      z-index: 9999;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 1.5rem;
    }
    .payment-modal-dialog {
      background: #FFFFFF;
      border-radius: 16px;
      max-width: 580px;
      width: 100%;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
      border: 1px solid #CBD5E1;
      overflow: hidden;
      animation: modalSlide 0.25s ease-out;
    }
    @keyframes modalSlide {
      from { transform: translateY(20px); opacity: 0; }
      to { transform: translateY(0); opacity: 1; }
    }

    .modal-header {
      background: #0F172A;
      color: #FFFFFF;
      padding: 1.25rem 1.5rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    .gateway-branding { display: flex; align-items: center; gap: 0.85rem; }
    .gateway-icon { font-size: 1.5rem; }
    .gateway-title { font-size: 1rem; color: #FFFFFF; margin: 0; font-weight: 700; }
    .gateway-sub { font-size: 0.72rem; color: #94A3B8; margin: 2px 0 0; }
    .close-btn {
      background: none;
      border: none;
      color: #FFFFFF;
      font-size: 1.25rem;
      cursor: pointer;
      opacity: 0.7;
    }
    .close-btn:hover { opacity: 1; }

    .modal-body {
      padding: 1.5rem;
    }
    .order-summary-pill {
      background: #F8FAFC;
      border: 1px solid #E2E8F0;
      border-radius: 8px;
      padding: 0.75rem 1rem;
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.25rem;
    }
    .pill-lbl { font-size: 0.72rem; color: #64748B; text-transform: uppercase; display: block; }
    .pill-val { font-size: 0.85rem; color: #0F172A; }
    .pill-amount { font-size: 1.25rem; color: #E8590C; font-weight: 800; display: block; }

    .payment-tabs {
      display: flex;
      border-bottom: 1.5px solid #E2E8F0;
      margin-bottom: 1.25rem;
      gap: 0.5rem;
    }
    .tab-btn {
      flex: 1;
      padding: 0.65rem 0.5rem;
      background: none;
      border: none;
      border-bottom: 2.5px solid transparent;
      color: #64748B;
      font-size: 0.85rem;
      font-weight: 600;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.4rem;
      transition: all 0.2s ease;
    }
    .tab-btn.active {
      color: #E8590C;
      border-bottom-color: #E8590C;
      background: #FFF7ED;
      border-radius: 6px 6px 0 0;
    }

    /* UPI Box */
    .upi-pay-box {
      display: flex;
      gap: 1.5rem;
      align-items: center;
      background: #FAF8F5;
      padding: 1.25rem;
      border-radius: 8px;
    }
    .qr-col { text-align: center; }
    .qr-frame {
      width: 140px;
      height: 140px;
      background: #FFFFFF;
      padding: 8px;
      border-radius: 8px;
      border: 1px solid #CBD5E1;
      margin: 0 auto 6px;
    }
    .qr-svg { width: 100%; height: 100%; }
    .scan-instruction { font-size: 0.68rem; color: #64748B; display: block; max-width: 140px; }

    .upi-input-col { flex: 1; }
    .form-label {
      font-size: 0.78rem;
      font-weight: 700;
      color: #0F172A;
      margin-bottom: 4px;
      display: block;
    }
    .form-control {
      width: 100%;
      padding: 0.65rem 0.85rem;
      border: 1.5px solid #CBD5E1;
      border-radius: 6px;
      font-size: 0.9rem;
      color: #0F172A;
    }
    .supported-apps {
      display: flex;
      align-items: center;
      gap: 0.4rem;
      margin-top: 0.75rem;
      flex-wrap: wrap;
      font-size: 0.72rem;
      color: #64748B;
    }
    .app-chip {
      background: #FFFFFF;
      border: 1px solid #CBD5E1;
      padding: 2px 6px;
      border-radius: 4px;
      font-weight: 600;
      color: #0F172A;
    }

    /* Card Box */
    .card-form-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
    }
    .full-width { grid-column: 1 / -1; }
    .input-with-icon { position: relative; }
    .card-type-logos {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 0.75rem;
      color: #64748B;
      font-weight: 600;
    }

    /* Net Banking Box */
    .banks-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 0.65rem;
      margin-top: 0.5rem;
    }
    .bank-chip {
      background: #F8FAFC;
      border: 1.5px solid #E2E8F0;
      border-radius: 6px;
      padding: 0.65rem 0.5rem;
      cursor: pointer;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.25rem;
      transition: all 0.15s ease;
    }
    .bank-chip:hover { border-color: #E8590C; background: #FFFFFF; }
    .bank-chip.active {
      border-color: #E8590C;
      background: #FFF7ED;
      box-shadow: 0 0 0 2px rgba(232, 89, 12, 0.2);
    }
    .bank-icon { font-size: 1.25rem; }
    .bank-name { font-size: 0.72rem; color: #0F172A; font-weight: 700; text-align: center; }

    .modal-footer {
      background: #F8FAFC;
      border-top: 1px solid #E2E8F0;
      padding: 1rem 1.5rem;
      display: flex;
      justify-content: flex-end;
      gap: 0.75rem;
    }
    .btn-payment-action {
      background: #E8590C;
      color: #FFFFFF;
      font-weight: 800;
      padding: 0.75rem 1.5rem;
      border-radius: 8px;
      border: none;
      cursor: pointer;
      box-shadow: 0 4px 12px rgba(232, 89, 12, 0.35);
    }
    .btn-payment-action:hover:not(:disabled) { background: #c2410c; }
    .btn-payment-action:disabled { opacity: 0.6; cursor: not-allowed; }

    /* ============================================================== */
    /* FLAWLESS PRINT MEDIA QUERIES (@media print)                    */
    /* ============================================================== */
    @media print {
      .no-print {
        display: none !important;
        visibility: hidden !important;
        height: 0 !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      .confirmation-page {
        padding: 0 !important;
        background: #FFFFFF !important;
        min-height: auto !important;
      }
      .container {
        max-width: 100% !important;
        width: 100% !important;
        margin: 0 !important;
        padding: 0 !important;
      }
      .official-voucher-document {
        border: 1px solid #94A3B8 !important;
        border-radius: 0 !important;
        box-shadow: none !important;
        padding: 10mm !important;
        margin: 0 !important;
        page-break-after: avoid !important;
      }
      .doc-header {
        border-bottom: 2px solid #000000 !important;
        margin-bottom: 8mm !important;
      }
      .meta-strip {
        background: #F1F5F9 !important;
        border: 1px solid #CBD5E1 !important;
        margin-bottom: 6mm !important;
      }
      .package-info-grid {
        background: #F8FAFC !important;
        border: 1px solid #E2E8F0 !important;
        padding: 8px !important;
      }
      .manifest-table-wrap {
        border: 1px solid #000000 !important;
      }
      .manifest-table th {
        background: #E2E8F0 !important;
        color: #000000 !important;
        border-bottom: 1px solid #000000 !important;
      }
      .manifest-table td {
        border-bottom: 1px solid #CBD5E1 !important;
      }
      .fare-statement-card {
        background: #F8FAFC !important;
        border: 1px solid #CBD5E1 !important;
      }
      .policy-callout {
        border-left: 3px solid #000000 !important;
        background: #F8FAFC !important;
      }
      .doc-section {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
        margin-bottom: 6mm !important;
        padding-bottom: 4mm !important;
      }
      .manifest-table tr {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
      .doc-footer {
        break-inside: avoid !important;
        page-break-inside: avoid !important;
      }
    }

    @media (max-width: 768px) {
      .doc-header { flex-direction: column; text-align: center; }
      .tcgl-brand { flex-direction: column; text-align: center; }
      .doc-stamp-box { text-align: center; }
      .barcode-simulation { align-items: center; }
      .meta-strip { grid-template-columns: 1fr 1fr; }
      .package-info-grid { grid-template-columns: 1fr; }
      .billing-grid { grid-template-columns: 1fr; }
      .upi-pay-box { flex-direction: column; }
      .banks-grid { grid-template-columns: repeat(2, 1fr); }
    }
  `]
})
export class BookingConfirmationComponent implements OnInit {
  private bookingService = inject(BookingService);
  private toast = inject(ToastService);
  private route = inject(ActivatedRoute);

  booking = signal<Booking | null>(null);
  today = new Date();

  // Payment Modal Signals
  showPaymentModal = signal<boolean>(false);
  activePaymentTab = signal<'upi' | 'card' | 'netbanking'>('upi');
  isProcessingPayment = signal<boolean>(false);

  paymentData = {
    upiId: '',
    cardNumber: '4532 8920 1145 9210',
    cardExpiry: '08/28',
    cardCvv: '342',
    cardHolder: '',
    bankName: 'State Bank of India'
  };

  popularBanks = [
    { name: 'State Bank of India', icon: '🏛️' },
    { name: 'HDFC Bank', icon: '🏦' },
    { name: 'ICICI Bank', icon: '💳' },
    { name: 'Axis Bank', icon: '🏢' },
    { name: 'Bank of Baroda', icon: '🏛️' },
    { name: 'Kotak Mahindra', icon: '🏦' }
  ];

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const idOrRef = params.get('idOrRef');
      if (idOrRef) {
        this.fetchBooking(idOrRef);
      }
    });

    this.route.queryParams.subscribe((queryParams) => {
      if (queryParams['pay'] === 'true') {
        this.openPaymentModal();
      }
    });
  }

  fetchBooking(idOrRef: string): void {
    this.bookingService.getBooking(idOrRef).subscribe({
      next: (res) => {
        if (res.success && res.booking) {
          this.booking.set(res.booking);
          this.paymentData.cardHolder = res.booking.contactInfo?.contactName || '';
          this.paymentData.upiId = (res.booking.contactInfo?.contactEmail?.split('@')[0] || 'rudra') + '@oksbi';
        }
      },
      error: () => {
        this.toast.error('Could not load booking details.');
      }
    });
  }

  openPaymentModal(): void {
    this.showPaymentModal.set(true);
  }

  closePaymentModal(): void {
    if (!this.isProcessingPayment()) {
      this.showPaymentModal.set(false);
    }
  }

  submitPayment(): void {
    const b = this.booking();
    if (!b) return;

    this.isProcessingPayment.set(true);

    const payload: any = {
      paymentMethod: this.activePaymentTab()
    };

    if (this.activePaymentTab() === 'upi') {
      payload.upiId = this.paymentData.upiId || 'direct-qr@okhdfc';
    } else if (this.activePaymentTab() === 'card') {
      const cleanCard = this.paymentData.cardNumber.replace(/\s+/g, '');
      payload.cardLast4 = cleanCard.slice(-4) || '9210';
      payload.cardHolderName = this.paymentData.cardHolder;
    } else if (this.activePaymentTab() === 'netbanking') {
      payload.bankName = this.paymentData.bankName;
    }

    // Simulate 3D Secure Verification delay of 1.2s
    setTimeout(() => {
      this.bookingService.processPayment(b.bookingReference, payload).subscribe({
        next: (res) => {
          this.isProcessingPayment.set(false);
          this.showPaymentModal.set(false);
          if (res.success && res.booking) {
            this.booking.set(res.booking);
            this.toast.success(
              `Payment of ₹${res.booking.totalAmount?.toLocaleString('en-IN')} verified successfully!`,
              'Payment Confirmed'
            );
          }
        },
        error: (err) => {
          this.isProcessingPayment.set(false);
          const msg = err.error?.message || 'Payment processing failed. Please try again.';
          this.toast.error(msg);
        }
      });
    }, 1200);
  }

  getRoomCount(travellerCount: number): number {
    return Math.max(1, Math.ceil(travellerCount / 2));
  }

  getAccommodationTierName(tier?: string): string {
    if (tier === 'budget') return 'Standard (2-Star)';
    if (tier === 'threeStar') return '3-Star Premium Deluxe';
    if (tier === 'fourStar') return '4-Star Royal Luxury';
    return 'Premium Accommodation';
  }

  getMealPreference(t: any): string {
    return t?.mealPreference || 'Pure Vegetarian';
  }

  printVoucher(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }
}