export interface Traveller {
  fullName: string;
  age: number;
  gender: 'Male' | 'Female' | 'Other';
  idProofType?: string;
  idProofNumber?: string;
}

export interface BookingSnapshot {
  name: string;
  slug: string;
  durationText: string;
  category: string;
  image?: string;
  accommodationTier: 'budget' | 'threeStar' | 'fourStar';
  hotelType?: string;
  unitPrice: number;
}

export interface BookingCancellation {
  isCancelled: boolean;
  cancelledAt?: string;
  reason?: string;
  deductionPercentage: number;
  deductionAmount: number;
  eligibleRefundAmount: number;
  refundStatus: 'not_applicable' | 'pending_approval' | 'processed' | 'declined';
}

export interface Booking {
  _id: string;
  bookingReference: string;
  user: any;
  package: any;
  packageSnapshot: BookingSnapshot;
  travelDate: string;
  travellers: Traveller[];
  travellerCount: number;
  contactInfo: {
    contactName: string;
    contactEmail: string;
    contactPhone: string;
  };
  specialRequests?: string;
  subtotal: number;
  taxAmount: number;
  totalAmount: number;
  bookingStatus: 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'rejected';
  paymentStatus: 'unpaid' | 'paid' | 'refunded' | 'failed';
  paymentDetails?: {
    provider: string;
    orderId?: string;
    paymentId?: string;
    paidAt?: string;
  };
  cancellation?: BookingCancellation;
  createdAt: string;
}
