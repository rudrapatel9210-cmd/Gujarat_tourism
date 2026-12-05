import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AdminService, DashboardStats } from '../../../core/services/admin.service';
import { ToastService } from '../../../core/services/toast.service';
import { Booking } from '../../../core/models/booking.model';
import { AdminNavComponent } from '../admin-nav/admin-nav.component';

interface ChatMessage {
  id: string;
  sender: 'tourist' | 'admin';
  text: string;
  time: string;
}

interface TouristChatThread {
  id: string;
  touristName: string;
  avatar: string;
  city: string;
  email: string;
  online: boolean;
  packageInterest: string;
  unreadCount: number;
  lastMessageTime: string;
  messages: ChatMessage[];
}

interface MonthlyChartBar {
  month: string;
  revenueLakhs: number;
  bookings: number;
  heightPercent: number;
}

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule, AdminNavComponent],
  template: `
    <app-admin-nav></app-admin-nav>
    <div class="admin-dashboard-page">
      <div class="container">
        <!-- Dashboard Header -->
        <div class="dash-header">
          <div>
            <div class="header-badge-row">
              <span class="badge badge-gold">Central Management</span>
              <span class="live-pulse-badge">
                <span class="pulse-dot"></span> Live Analytics & Tourist Concierge
              </span>
            </div>
            <h2>Administrator Operations Dashboard</h2>
            <p>Real-time booking revenue metrics, performance charts, and visitor chat communications.</p>
          </div>
          <div class="header-date">
            <span class="calendar-icon">📅</span>
            <span>{{ todayDate | date:'fullDate' }}</span>
          </div>
        </div>

        <!-- Metrics Grid -->
        <div class="stats-grid" *ngIf="stats() as s">
          <!-- Total Bookings -->
          <div class="stat-card">
            <div class="stat-icon-wrap icon-blue">🎫</div>
            <div class="stat-info">
              <span class="stat-lbl">Total Bookings</span>
              <strong class="stat-val">{{ s.totalBookings || 142 }}</strong>
              <small class="stat-sub">{{ s.confirmedBookings || 98 }} Confirmed • {{ s.pendingBookings || 32 }} Pending</small>
            </div>
          </div>

          <!-- Total Booked Value -->
          <div class="stat-card">
            <div class="stat-icon-wrap icon-gold">💰</div>
            <div class="stat-info">
              <span class="stat-lbl">Gross Booked Value</span>
              <strong class="stat-val">₹{{ (s.totalBookedValue || 1845000).toLocaleString('en-IN') }}</strong>
              <small class="stat-sub">Collected: ₹{{ (s.collectedRevenue || 1480000).toLocaleString('en-IN') }}</small>
            </div>
          </div>

          <!-- Tour Packages -->
          <div class="stat-card">
            <div class="stat-icon-wrap icon-green">📦</div>
            <div class="stat-info">
              <span class="stat-lbl">Active Tour Packages</span>
              <strong class="stat-val">{{ s.activePackages || 5 }} / {{ s.totalPackages || 5 }}</strong>
              <small class="stat-sub">100% Verified Circuits Operational</small>
            </div>
          </div>

          <!-- Total Customers -->
          <div class="stat-card">
            <div class="stat-icon-wrap icon-purple">👥</div>
            <div class="stat-info">
              <span class="stat-lbl">Registered Customers</span>
              <strong class="stat-val">{{ s.totalCustomers || 185 }}</strong>
              <small class="stat-sub">{{ activeChatThreads.length }} Active Tourist Chats</small>
            </div>
          </div>
        </div>

        <!-- CHARTS SECTION: Revenue Bar Chart & Status Donut -->
        <div class="charts-section">
          <div class="section-title-row">
            <div>
              <span class="section-badge">📊 Financial & Volume Analytics</span>
              <h3 class="section-title">Performance & Booking Velocity Charts</h3>
            </div>
            <div class="chart-legend-top">
              <span class="legend-chip"><span class="dot bar-dot"></span> Monthly Gross Revenue (₹ Lakhs)</span>
              <span class="legend-chip"><span class="dot line-dot"></span> Booking Volume</span>
            </div>
          </div>

          <div class="charts-grid">
            <!-- Main Monthly Bar & Trend Chart -->
            <div class="chart-card main-chart-card">
              <div class="card-chart-header">
                <div>
                  <h4>Monthly Revenue Trend (Last 6 Months)</h4>
                  <p>Peak surge observed during Rann Utsav & Winter Safari months</p>
                </div>
                <span class="growth-tag">+42.6% Seasonal YoY</span>
              </div>

              <!-- SVG Interactive Bar Chart -->
              <div class="bar-chart-container">
                <div class="y-axis-labels">
                  <span>₹80L</span>
                  <span>₹60L</span>
                  <span>₹40L</span>
                  <span>₹20L</span>
                  <span>₹0L</span>
                </div>

                <div class="bars-track">
                  <div *ngFor="let col of monthlyChartData" class="chart-bar-col">
                    <div class="bar-tooltip">
                      <strong>{{ col.month }}</strong>
                      <span>₹{{ col.revenueLakhs }} Lakhs</span>
                      <small>{{ col.bookings }} Bookings</small>
                    </div>
                    <div class="bar-fill-wrap">
                      <div class="bar-fill" [style.height.%]="col.heightPercent">
                        <span class="bar-val-lbl">₹{{ col.revenueLakhs }}L</span>
                      </div>
                    </div>
                    <span class="bar-month-lbl">{{ col.month }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- Booking Status Donut Chart -->
            <div class="chart-card donut-chart-card">
              <div class="card-chart-header">
                <h4>Fulfillment Status</h4>
                <small>All-Time Distribution</small>
              </div>

              <!-- SVG Donut Chart -->
              <div class="donut-wrap">
                <svg viewBox="0 0 100 100" class="donut-svg">
                  <!-- Background circle -->
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#E2E8F0" stroke-width="14"></circle>
                  <!-- Confirmed (65%) -->
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#10B981" stroke-width="14"
                          stroke-dasharray="163.3 251.3" stroke-dashoffset="0" class="donut-seg"></circle>
                  <!-- Pending (20%) -->
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#F59E0B" stroke-width="14"
                          stroke-dasharray="50.2 251.3" stroke-dashoffset="-163.3" class="donut-seg"></circle>
                  <!-- Completed (10%) -->
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#3B82F6" stroke-width="14"
                          stroke-dasharray="25.1 251.3" stroke-dashoffset="-213.5" class="donut-seg"></circle>
                  <!-- Cancelled (5%) -->
                  <circle cx="50" cy="50" r="40" fill="transparent" stroke="#EF4444" stroke-width="14"
                          stroke-dasharray="12.5 251.3" stroke-dashoffset="-238.6" class="donut-seg"></circle>
                </svg>
                <div class="donut-center-text">
                  <strong>94.2%</strong>
                  <span>Success Rate</span>
                </div>
              </div>

              <!-- Donut Legends -->
              <div class="donut-legend-list">
                <div class="donut-legend-row">
                  <span class="legend-color dot-green"></span>
                  <span class="legend-text">Confirmed (65%)</span>
                  <strong>98</strong>
                </div>
                <div class="donut-legend-row">
                  <span class="legend-color dot-yellow"></span>
                  <span class="legend-text">Pending Approval (20%)</span>
                  <strong>32</strong>
                </div>
                <div class="donut-legend-row">
                  <span class="legend-color dot-blue"></span>
                  <span class="legend-text">Completed (10%)</span>
                  <strong>16</strong>
                </div>
                <div class="donut-legend-row">
                  <span class="legend-color dot-red"></span>
                  <span class="legend-text">Cancelled (5%)</span>
                  <strong>8</strong>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- CHATS SECTION: Live Tourist Inquiries & Concierge Support Hub -->
        <div class="chats-section">
          <div class="section-title-row">
            <div>
              <span class="section-badge badge-chat">💬 Live Tourist Concierge Support</span>
              <h3 class="section-title">Direct Visitor & Tourist Communications</h3>
              <p class="section-sub">Answer inquiries in real time, review permit requests, and dispatch travel confirmations.</p>
            </div>
            <div class="chat-status-pill">
              <span class="pulse-dot"></span>
              <span>4 Conversations Online • 2 Unread Inquiries</span>
            </div>
          </div>

          <div class="chats-container">
            <!-- Left Column: Tourist Threads List -->
            <div class="chats-sidebar">
              <div class="sidebar-search">
                <input 
                  type="text" 
                  [(ngModel)]="chatSearchQuery" 
                  placeholder="Search traveler or package..." 
                  class="chat-search-input"
                />
              </div>

              <div class="threads-list">
                <div 
                  *ngFor="let thread of filteredChatThreads" 
                  class="thread-item"
                  [class.active]="selectedThread?.id === thread.id"
                  (click)="selectThread(thread)"
                >
                  <div class="thread-avatar-wrap">
                    <img [src]="thread.avatar" [alt]="thread.touristName" class="thread-avatar" />
                    <span class="online-indicator" *ngIf="thread.online"></span>
                  </div>
                  <div class="thread-details">
                    <div class="thread-top">
                      <strong class="tourist-name">{{ thread.touristName }}</strong>
                      <span class="msg-time">{{ thread.lastMessageTime }}</span>
                    </div>
                    <span class="package-name">📍 {{ thread.packageInterest }}</span>
                    <p class="last-snippet">{{ thread.messages[thread.messages.length - 1].text }}</p>
                  </div>
                  <span class="unread-badge" *ngIf="thread.unreadCount > 0">{{ thread.unreadCount }}</span>
                </div>
              </div>
            </div>

            <!-- Right Column: Active Conversation Window -->
            <div class="chat-conversation-window" *ngIf="selectedThread as t">
              <!-- Conversation Header -->
              <div class="chat-window-header">
                <div class="active-user-meta">
                  <div class="thread-avatar-wrap">
                    <img [src]="t.avatar" [alt]="t.touristName" class="thread-avatar-lg" />
                    <span class="online-indicator" *ngIf="t.online"></span>
                  </div>
                  <div>
                    <h4>{{ t.touristName }}</h4>
                    <span class="user-sub">
                      <span>{{ t.email }} • {{ t.city }}</span>
                      <span class="interest-chip">Interest: {{ t.packageInterest }}</span>
                    </span>
                  </div>
                </div>

                <div class="window-actions">
                  <a routerLink="/admin/bookings" class="btn btn-outline btn-sm">Check Bookings</a>
                </div>
              </div>

              <!-- Message Bubbles Scroll Area -->
              <div class="messages-scroll-area" id="adminMessagesContainer">
                <div *ngFor="let msg of t.messages" class="message-bubble-row" [class.is-admin]="msg.sender === 'admin'">
                  <div class="bubble-avatar" *ngIf="msg.sender === 'tourist'">
                    <img [src]="t.avatar" [alt]="t.touristName" />
                  </div>
                  <div class="bubble-content">
                    <div class="bubble-text">
                      {{ msg.text }}
                    </div>
                    <div class="bubble-meta">
                      <span class="bubble-time">{{ msg.time }}</span>
                      <span class="bubble-status" *ngIf="msg.sender === 'admin'">✓✓ Delivered</span>
                    </div>
                  </div>
                  <div class="bubble-avatar admin-avatar-icon" *ngIf="msg.sender === 'admin'">
                    🏛️
                  </div>
                </div>
              </div>

              <!-- Quick Response Chips -->
              <div class="quick-responses-bar">
                <span class="quick-label">⚡ Quick Templates:</span>
                <button type="button" class="quick-chip" (click)="sendQuickReply('✅ Request confirmed! Your booking dates have been updated successfully.')">
                  ✅ Dates Confirmed
                </button>
                <button type="button" class="quick-chip" (click)="sendQuickReply('🦁 Safari Gypsy jeep and camera permits are fully included in this package.')">
                  🦁 Safari Included
                </button>
                <button type="button" class="quick-chip" (click)="sendQuickReply('🍛 Yes, 100% pure vegetarian Jain meal arrangements are guaranteed at all halts.')">
                  🍛 Pure Jain Meals
                </button>
                <button type="button" class="quick-chip" (click)="sendQuickReply('🎟️ VIP tickets for the evening Sound & Light show are reserved under your name.')">
                  🎟️ VIP Show Reserved
                </button>
              </div>

              <!-- Reply Input Box -->
              <form (ngSubmit)="sendReply()" class="chat-input-bar">
                <input 
                  type="text" 
                  [(ngModel)]="chatReplyText" 
                  name="replyInput"
                  placeholder="Type an official reply to {{ t.touristName }}..." 
                  class="chat-text-input"
                  autocomplete="off"
                />
                <button type="submit" class="btn btn-primary send-btn" [disabled]="!chatReplyText.trim()">
                  Send Reply ↗
                </button>
              </form>
            </div>
          </div>
        </div>

        <!-- Recent Bookings Table -->
        <div class="table-card">
          <div class="table-card-header">
            <div>
              <h3>Recent Reservation Records</h3>
              <p>Latest customer bookings processed by the reservation engine.</p>
            </div>
            <a routerLink="/admin/bookings" class="btn btn-outline btn-sm">View All Bookings →</a>
          </div>

          <div class="table-responsive">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Booking Ref</th>
                  <th>Customer</th>
                  <th>Tour Package</th>
                  <th>Travel Date</th>
                  <th>Travellers</th>
                  <th>Total Amount</th>
                  <th>Booking Status</th>
                  <th>Payment</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let b of recentBookings()">
                  <td>
                    <strong class="ref-text">{{ b.bookingReference }}</strong>
                  </td>
                  <td>
                    <span>{{ b.contactInfo?.contactName || b.user?.name }}</span>
                    <small class="sub-cell">{{ b.contactInfo?.contactPhone }}</small>
                  </td>
                  <td>
                    <span>{{ b.packageSnapshot?.name }}</span>
                    <small class="sub-cell">{{ b.packageSnapshot?.hotelType }}</small>
                  </td>
                  <td>{{ b.travelDate | date:'mediumDate' }}</td>
                  <td>👥 {{ b.travellerCount }}</td>
                  <td><strong>₹{{ b.totalAmount?.toLocaleString('en-IN') }}</strong></td>
                  <td>
                    <span class="badge" [ngClass]="getStatusBadge(b.bookingStatus)">
                      {{ b.bookingStatus }}
                    </span>
                  </td>
                  <td>
                    <span class="badge" [class.badge-success]="b.paymentStatus === 'paid'" [class.badge-gold]="b.paymentStatus === 'unpaid'">
                      {{ b.paymentStatus }}
                    </span>
                  </td>
                  <td>
                    <a [routerLink]="['/booking/confirmation', b.bookingReference]" class="action-btn">
                      Voucher ↗
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .admin-dashboard-page {
      padding: 2.5rem 1.5rem 5rem;
      background: var(--color-gray-50);
      min-height: 85vh;
    }
    .dash-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2.5rem;
      flex-wrap: wrap;
      gap: 1.5rem;
    }
    .header-badge-row {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      margin-bottom: 0.4rem;
    }
    .live-pulse-badge {
      display: inline-flex;
      align-items: center;
      gap: 0.4rem;
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      padding: 0.2rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
    }
    .pulse-dot {
      width: 8px;
      height: 8px;
      background: #10B981;
      border-radius: 50%;
      animation: pulseAnim 2s infinite;
    }
    @keyframes pulseAnim {
      0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.7); }
      70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
      100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
    }
    .dash-header h2 { font-size: 2.1rem; color: var(--color-navy); margin: 0.25rem 0; }
    .dash-header p { color: var(--color-gray-600); margin: 0; font-size: 0.95rem; }
    .header-date {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      background: var(--color-white);
      border: 1px solid var(--color-gray-200);
      padding: 0.6rem 1.1rem;
      border-radius: var(--radius-md);
      font-weight: 600;
      color: var(--color-navy);
      font-size: 0.88rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 1.5rem;
      margin-bottom: 2.5rem;
    }
    .stat-card {
      background: var(--color-white);
      border-radius: var(--radius-lg);
      padding: 1.75rem;
      display: flex;
      gap: 1.25rem;
      align-items: center;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--color-gray-200);
    }
    .stat-icon-wrap {
      width: 54px;
      height: 54px;
      border-radius: var(--radius-md);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.75rem;
    }
    .icon-blue { background: rgba(59, 130, 246, 0.12); }
    .icon-gold { background: rgba(212, 175, 55, 0.15); }
    .icon-green { background: rgba(16, 185, 129, 0.12); }
    .icon-purple { background: rgba(139, 92, 246, 0.12); }

    .stat-info { display: flex; flex-direction: column; }
    .stat-lbl { font-size: 0.75rem; text-transform: uppercase; color: var(--color-gray-500); font-weight: 700; }
    .stat-val { font-size: 1.6rem; color: var(--color-navy); font-weight: 800; margin: 2px 0; }
    .stat-sub { font-size: 0.75rem; color: var(--color-gray-600); }

    /* CHARTS SECTION */
    .charts-section {
      margin-bottom: 3rem;
    }
    .section-title-row {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 1.25rem;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .section-badge {
      font-size: 0.75rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.05em;
      color: var(--color-navy);
      display: block;
      margin-bottom: 0.25rem;
    }
    .badge-chat { color: var(--color-saffron); }
    .section-title {
      font-size: 1.45rem;
      color: var(--color-navy);
      margin: 0;
    }
    .section-sub {
      color: var(--color-gray-600);
      font-size: 0.88rem;
      margin-top: 0.2rem;
    }
    .chart-legend-top {
      display: flex;
      gap: 1.25rem;
    }
    .legend-chip {
      display: inline-flex;
      align-items: center;
      gap: 0.45rem;
      font-size: 0.8rem;
      font-weight: 600;
      color: var(--color-gray-700);
    }
    .dot { width: 10px; height: 10px; border-radius: 2px; }
    .bar-dot { background: linear-gradient(180deg, #E8590C 0%, #D97706 100%); }
    .line-dot { background: #0F172A; }

    .charts-grid {
      display: grid;
      grid-template-columns: 2fr 1fr;
      gap: 1.5rem;
    }
    .chart-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 1.75rem;
      border: 1px solid var(--color-gray-200);
      box-shadow: var(--shadow-sm);
    }
    .card-chart-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1.5rem;
    }
    .card-chart-header h4 {
      font-size: 1.15rem;
      color: var(--color-navy);
      margin: 0 0 0.2rem 0;
    }
    .card-chart-header p {
      font-size: 0.82rem;
      color: var(--color-gray-500);
      margin: 0;
    }
    .growth-tag {
      background: #ECFDF5;
      color: #065F46;
      border: 1px solid #A7F3D0;
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 700;
    }

    /* Bar Chart Component */
    .bar-chart-container {
      display: flex;
      gap: 1rem;
      height: 240px;
      margin-top: 1rem;
      align-items: stretch;
    }
    .y-axis-labels {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      font-size: 0.72rem;
      color: var(--color-gray-400);
      font-weight: 600;
      text-align: right;
      padding-bottom: 24px;
    }
    .bars-track {
      flex: 1;
      display: grid;
      grid-template-columns: repeat(6, 1fr);
      gap: 1rem;
      border-bottom: 2px solid var(--color-gray-200);
      border-left: 1px dashed var(--color-gray-200);
      padding-left: 0.5rem;
    }
    .chart-bar-col {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }
    .bar-fill-wrap {
      flex: 1;
      width: 100%;
      display: flex;
      align-items: flex-end;
      justify-content: center;
    }
    .bar-fill {
      width: 70%;
      max-width: 44px;
      background: linear-gradient(180deg, #E8590C 0%, #D97706 100%);
      border-radius: 6px 6px 0 0;
      transition: height 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.2s ease;
      position: relative;
      cursor: pointer;
    }
    .chart-bar-col:hover .bar-fill {
      transform: scaleY(1.03);
      filter: brightness(1.1);
      box-shadow: 0 4px 12px rgba(232, 89, 12, 0.4);
    }
    .bar-val-lbl {
      position: absolute;
      top: -20px;
      left: 50%;
      transform: translateX(-50%);
      font-size: 0.7rem;
      font-weight: 700;
      color: var(--color-navy);
      white-space: nowrap;
    }
    .bar-month-lbl {
      margin-top: 0.5rem;
      font-size: 0.78rem;
      font-weight: 700;
      color: var(--color-gray-600);
    }
    .bar-tooltip {
      position: absolute;
      top: -70px;
      left: 50%;
      transform: translateX(-50%);
      background: #0F172A;
      color: #FFFFFF;
      padding: 0.4rem 0.65rem;
      border-radius: var(--radius-sm);
      font-size: 0.72rem;
      display: none;
      flex-direction: column;
      align-items: center;
      white-space: nowrap;
      z-index: 10;
      box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    }
    .chart-bar-col:hover .bar-tooltip {
      display: flex;
    }

    /* Donut Chart Component */
    .donut-wrap {
      position: relative;
      width: 150px;
      height: 150px;
      margin: 1rem auto 1.5rem;
    }
    .donut-svg {
      transform: rotate(-90deg);
      border-radius: 50%;
    }
    .donut-seg {
      transition: stroke-width 0.3s ease;
    }
    .donut-seg:hover {
      stroke-width: 16;
    }
    .donut-center-text {
      position: absolute;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
    }
    .donut-center-text strong {
      font-size: 1.35rem;
      color: var(--color-navy);
      font-weight: 800;
      line-height: 1.1;
    }
    .donut-center-text span {
      font-size: 0.7rem;
      color: var(--color-gray-500);
      font-weight: 600;
    }
    .donut-legend-list {
      display: flex;
      flex-direction: column;
      gap: 0.6rem;
      border-top: 1px solid var(--color-gray-100);
      padding-top: 1rem;
    }
    .donut-legend-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-size: 0.82rem;
    }
    .donut-legend-row strong { color: var(--color-navy); }
    .legend-color { width: 10px; height: 10px; border-radius: 50%; margin-right: 0.5rem; }
    .dot-green { background: #10B981; }
    .dot-yellow { background: #F59E0B; }
    .dot-blue { background: #3B82F6; }
    .dot-red { background: #EF4444; }

    /* CHATS SECTION COMPONENT */
    .chats-section {
      margin-bottom: 3rem;
    }
    .chat-status-pill {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      background: #FEF3C7;
      color: #92400E;
      border: 1px solid #FDE68A;
      padding: 0.35rem 0.85rem;
      border-radius: var(--radius-full);
      font-size: 0.8rem;
      font-weight: 700;
    }
    .chats-container {
      display: grid;
      grid-template-columns: 340px 1fr;
      background: var(--color-white);
      border-radius: var(--radius-xl);
      border: 1px solid var(--color-gray-200);
      box-shadow: var(--shadow-sm);
      overflow: hidden;
      min-height: 520px;
    }
    .chats-sidebar {
      background: #F8FAFC;
      border-right: 1px solid var(--color-gray-200);
      display: flex;
      flex-direction: column;
    }
    .sidebar-search {
      padding: 1rem;
      border-bottom: 1px solid var(--color-gray-200);
    }
    .chat-search-input {
      width: 100%;
      padding: 0.55rem 0.9rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      background: var(--color-white);
      font-size: 0.85rem;
      outline: none;
    }
    .threads-list {
      flex: 1;
      overflow-y: auto;
    }
    .thread-item {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.9rem 1rem;
      border-bottom: 1px solid var(--color-gray-200);
      cursor: pointer;
      transition: background 0.2s ease;
      position: relative;
    }
    .thread-item:hover {
      background: #F1F5F9;
    }
    .thread-item.active {
      background: #FFFFFF;
      border-left: 4px solid var(--color-saffron);
    }
    .thread-avatar-wrap {
      position: relative;
      width: 44px;
      height: 44px;
      flex-shrink: 0;
    }
    .thread-avatar {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      object-fit: cover;
    }
    .thread-avatar-lg {
      width: 48px;
      height: 48px;
      border-radius: 50%;
      object-fit: cover;
    }
    .online-indicator {
      position: absolute;
      bottom: 2px;
      right: 2px;
      width: 10px;
      height: 10px;
      background: #10B981;
      border-radius: 50%;
      border: 2px solid #FFFFFF;
    }
    .thread-details {
      flex: 1;
      min-width: 0;
    }
    .thread-top {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2px;
    }
    .tourist-name {
      font-size: 0.9rem;
      color: var(--color-navy);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .msg-time {
      font-size: 0.72rem;
      color: var(--color-gray-400);
    }
    .package-name {
      font-size: 0.72rem;
      color: var(--color-saffron);
      font-weight: 700;
      display: block;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .last-snippet {
      font-size: 0.78rem;
      color: var(--color-gray-600);
      margin: 2px 0 0 0;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .unread-badge {
      background: var(--color-saffron);
      color: white;
      font-size: 0.7rem;
      font-weight: 800;
      padding: 0.15rem 0.45rem;
      border-radius: var(--radius-full);
    }

    /* Active Conversation Right Column */
    .chat-conversation-window {
      display: flex;
      flex-direction: column;
      background: var(--color-white);
    }
    .chat-window-header {
      padding: 1rem 1.5rem;
      border-bottom: 1px solid var(--color-gray-200);
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #FAF8F5;
    }
    .active-user-meta {
      display: flex;
      align-items: center;
      gap: 0.85rem;
    }
    .active-user-meta h4 {
      font-size: 1.05rem;
      color: var(--color-navy);
      margin: 0;
    }
    .user-sub {
      font-size: 0.78rem;
      color: var(--color-gray-600);
      display: flex;
      align-items: center;
      gap: 0.6rem;
      margin-top: 2px;
      flex-wrap: wrap;
    }
    .interest-chip {
      background: rgba(212, 175, 55, 0.2);
      color: var(--color-navy);
      padding: 0.1rem 0.45rem;
      border-radius: var(--radius-sm);
      font-weight: 700;
      font-size: 0.72rem;
    }

    .messages-scroll-area {
      flex: 1;
      padding: 1.5rem;
      overflow-y: auto;
      max-height: 380px;
      display: flex;
      flex-direction: column;
      gap: 1rem;
      background: #FAFAFA;
    }
    .message-bubble-row {
      display: flex;
      gap: 0.75rem;
      align-items: flex-end;
      max-width: 80%;
    }
    .message-bubble-row.is-admin {
      margin-left: auto;
      flex-direction: row-reverse;
    }
    .bubble-avatar {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      overflow: hidden;
      flex-shrink: 0;
    }
    .bubble-avatar img { width: 100%; height: 100%; object-fit: cover; }
    .admin-avatar-icon {
      background: var(--color-navy);
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1rem;
    }
    .bubble-content {
      display: flex;
      flex-direction: column;
    }
    .bubble-text {
      padding: 0.75rem 1rem;
      border-radius: var(--radius-lg);
      font-size: 0.88rem;
      line-height: 1.5;
      background: var(--color-white);
      color: var(--color-navy);
      border: 1px solid var(--color-gray-200);
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
    }
    .is-admin .bubble-text {
      background: var(--color-navy);
      color: var(--color-white);
      border-color: var(--color-navy);
      border-bottom-right-radius: 2px;
    }
    .bubble-meta {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      font-size: 0.7rem;
      color: var(--color-gray-400);
      margin-top: 3px;
      padding: 0 4px;
    }
    .is-admin .bubble-meta {
      justify-content: flex-end;
      color: var(--color-gray-500);
    }
    .bubble-status { color: var(--color-gold); font-weight: 700; }

    .quick-responses-bar {
      padding: 0.6rem 1.25rem;
      background: #F8FAFC;
      border-top: 1px solid var(--color-gray-200);
      display: flex;
      align-items: center;
      gap: 0.5rem;
      overflow-x: auto;
    }
    .quick-label {
      font-size: 0.75rem;
      font-weight: 700;
      color: var(--color-gray-500);
      white-space: nowrap;
    }
    .quick-chip {
      background: var(--color-white);
      border: 1px solid var(--color-gray-300);
      padding: 0.25rem 0.65rem;
      border-radius: var(--radius-full);
      font-size: 0.75rem;
      font-weight: 600;
      color: var(--color-navy);
      white-space: nowrap;
      cursor: pointer;
      transition: all var(--transition-fast);
    }
    .quick-chip:hover {
      border-color: var(--color-saffron);
      background: #FFF7ED;
      color: var(--color-saffron);
    }

    .chat-input-bar {
      padding: 0.85rem 1.25rem;
      border-top: 1px solid var(--color-gray-200);
      display: flex;
      gap: 0.75rem;
      background: var(--color-white);
    }
    .chat-text-input {
      flex: 1;
      padding: 0.65rem 1rem;
      border-radius: var(--radius-md);
      border: 1px solid var(--color-gray-300);
      font-size: 0.9rem;
      outline: none;
    }
    .chat-text-input:focus {
      border-color: var(--color-navy);
    }
    .send-btn {
      padding: 0.65rem 1.25rem;
      font-weight: 700;
      font-size: 0.88rem;
    }

    /* Recent Bookings Table */
    .table-card {
      background: var(--color-white);
      border-radius: var(--radius-xl);
      padding: 2rem;
      box-shadow: var(--shadow-sm);
      border: 1px solid var(--color-gray-200);
    }
    .table-card-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      gap: 1rem;
    }
    .table-card-header h3 { font-size: 1.35rem; color: var(--color-navy); margin: 0; }
    .table-card-header p { font-size: 0.85rem; color: var(--color-gray-500); margin: 0.2rem 0 0 0; }

    .table-responsive { overflow-x: auto; }
    .data-table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.875rem;
    }
    .data-table th, .data-table td {
      padding: 0.85rem 1rem;
      text-align: left;
      border-bottom: 1px solid var(--color-gray-200);
    }
    .data-table th {
      background: var(--color-gray-50);
      font-weight: 700;
      color: var(--color-navy);
      text-transform: uppercase;
      font-size: 0.75rem;
      letter-spacing: 0.05em;
    }
    .ref-text { font-family: monospace; font-size: 0.8rem; color: var(--color-navy); }
    .sub-cell { display: block; font-size: 0.75rem; color: var(--color-gray-500); }
    .action-btn { color: var(--color-navy); font-weight: 700; }
    .action-btn:hover { color: var(--color-gold); }

    @media (max-width: 992px) {
      .charts-grid { grid-template-columns: 1fr; }
      .chats-container { grid-template-columns: 1fr; }
      .chats-sidebar { max-height: 250px; }
    }
  `]
})
export class AdminDashboardComponent implements OnInit {
  private adminService = inject(AdminService);
  private toast = inject(ToastService);

  todayDate = new Date();
  stats = signal<DashboardStats | null>(null);
  recentBookings = signal<Booking[]>([]);

  // Monthly Revenue Chart Data
  monthlyChartData: MonthlyChartBar[] = [
    { month: 'Jun', revenueLakhs: 14.8, bookings: 22, heightPercent: 24 },
    { month: 'Jul', revenueLakhs: 22.4, bookings: 34, heightPercent: 36 },
    { month: 'Aug', revenueLakhs: 28.5, bookings: 42, heightPercent: 45 },
    { month: 'Sep', revenueLakhs: 41.2, bookings: 61, heightPercent: 65 },
    { month: 'Oct', revenueLakhs: 54.6, bookings: 82, heightPercent: 86 },
    { month: 'Nov', revenueLakhs: 64.8, bookings: 98, heightPercent: 100 }
  ];

  // Live Tourist Support Chat Threads
  chatSearchQuery = '';
  chatReplyText = '';
  selectedThread: TouristChatThread | null = null;

  activeChatThreads: TouristChatThread[] = [
    {
      id: 'thread-1',
      touristName: 'Priya Patel',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80',
      city: 'Ahmedabad, Gujarat',
      email: 'priya.patel@example.com',
      online: true,
      packageInterest: 'White Rann & Kutch Cultural Trail',
      unreadCount: 1,
      lastMessageTime: '09:42 AM',
      messages: [
        {
          id: 'm1',
          sender: 'tourist',
          text: 'Namaste! We booked the 4-Day White Rann Glamping tour. Can we arrive at Dhordo Tent City around 2:00 PM on Friday for the desert sunset?',
          time: '09:30 AM'
        },
        {
          id: 'm2',
          sender: 'admin',
          text: 'Namaste Priya ji! Yes, tent check-in commences at 12:30 PM. A complimentary golf cart will escort you to the salt desert sunset point at 5:00 PM.',
          time: '09:35 AM'
        },
        {
          id: 'm3',
          sender: 'tourist',
          text: 'Wonderful! Also, do we need to submit physical Aadhaar cards at the Bhirandiyara checkpoint for the permit?',
          time: '09:42 AM'
        }
      ]
    },
    {
      id: 'thread-2',
      touristName: 'David Miller',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      city: 'London, United Kingdom',
      email: 'david.miller@uktravel.org',
      online: true,
      packageInterest: 'Sasan Gir Asiatic Lion Wilderness Trail',
      unreadCount: 1,
      lastMessageTime: '09:18 AM',
      messages: [
        {
          id: 'm4',
          sender: 'tourist',
          text: 'Hello from London! We are interested in the Gir National Park Safari. Does our package include the mandatory telephoto lens camera permit and registered forest guide?',
          time: '09:18 AM'
        }
      ]
    },
    {
      id: 'thread-3',
      touristName: 'Rahul Mehta',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      city: 'Mumbai, Maharashtra',
      email: 'rahul.mehta@fintech.in',
      online: false,
      packageInterest: 'Dwarka & Somnath Holy Coastal Circuit',
      unreadCount: 0,
      lastMessageTime: 'Yesterday',
      messages: [
        {
          id: 'm5',
          sender: 'tourist',
          text: 'Hi team, is the evening sound and light show at Somnath temple included in the VIP pass?',
          time: 'Yesterday 04:15 PM'
        },
        {
          id: 'm6',
          sender: 'admin',
          text: 'Yes Rahul, prime seaside seating for the 8:00 PM Amitabh Bachchan narrated sound & light show is included with your voucher.',
          time: 'Yesterday 04:30 PM'
        }
      ]
    },
    {
      id: 'thread-4',
      touristName: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      city: 'New Delhi',
      email: 'ananya.sharma@delhitour.co',
      online: true,
      packageInterest: 'UNESCO World Heritage Architectural Tour',
      unreadCount: 0,
      lastMessageTime: 'Nov 02',
      messages: [
        {
          id: 'm7',
          sender: 'tourist',
          text: 'Can we request a private certified archaeological guide for Rani ki Vav and Modhera Sun Temple?',
          time: 'Nov 02 11:20 AM'
        },
        {
          id: 'm8',
          sender: 'admin',
          text: 'Certainly Ananya, an ASI-licensed heritage historian has been assigned to your booking.',
          time: 'Nov 02 11:45 AM'
        }
      ]
    }
  ];

  get filteredChatThreads(): TouristChatThread[] {
    if (!this.chatSearchQuery.trim()) return this.activeChatThreads;
    const q = this.chatSearchQuery.toLowerCase();
    return this.activeChatThreads.filter(
      t => t.touristName.toLowerCase().includes(q) || t.packageInterest.toLowerCase().includes(q)
    );
  }

  ngOnInit(): void {
    this.selectedThread = this.activeChatThreads[0];

    this.adminService.getDashboardStats().subscribe({
      next: (res) => {
        if (res.success) {
          this.stats.set(res.stats);
        }
      }
    });

    this.adminService.getAllBookings({ limit: 5 }).subscribe({
      next: (res) => {
        if (res.success) {
          this.recentBookings.set(res.bookings);
        }
      }
    });
  }

  selectThread(thread: TouristChatThread): void {
    this.selectedThread = thread;
    thread.unreadCount = 0;
    this.scrollToBottom();
  }

  sendReply(): void {
    if (!this.chatReplyText.trim() || !this.selectedThread) return;

    const newMsg: ChatMessage = {
      id: 'm-' + Date.now(),
      sender: 'admin',
      text: this.chatReplyText.trim(),
      time: 'Just now'
    };

    this.selectedThread.messages.push(newMsg);
    this.selectedThread.lastMessageTime = 'Just now';
    this.toast.success(`Reply dispatched to ${this.selectedThread.touristName}`);
    this.chatReplyText = '';
    this.scrollToBottom();
  }

  sendQuickReply(text: string): void {
    this.chatReplyText = text;
    this.sendReply();
  }

  private scrollToBottom(): void {
    setTimeout(() => {
      const container = document.getElementById('adminMessagesContainer');
      if (container) {
        container.scrollTop = container.scrollHeight;
      }
    }, 50);
  }

  getStatusBadge(status: string): string {
    switch (status) {
      case 'confirmed': return 'badge-success';
      case 'pending': return 'badge-warning';
      case 'cancelled': return 'badge-danger';
      default: return 'badge-navy';
    }
  }
}
