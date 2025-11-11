export interface Payment {
  id: number;
  orderId: number;
  amount: number;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED' | 'CANCELLED';
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD' | 'PAYPAL' | 'BANK_TRANSFER' | 'CASH';
  transactions: PaymentTransaction[];
  createdAt: string;
  updatedAt: string;
}

export interface PaymentTransaction {
  id: number;
  transactionId: string;
  paymentId: number;
  amount: number;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED';
  gatewayResponse?: string;
  createdAt: string;
}

export interface PaymentCreatePayload {
  orderId: number;
  amount: number;
  paymentMethod: 'CREDIT_CARD' | 'DEBIT_CARD' | 'PAYPAL' | 'BANK_TRANSFER' | 'CASH';
}

export interface PaymentStatusResponse {
  transactionId: string;
  status: 'PENDING' | 'SUCCESS' | 'FAILED' | 'CANCELLED';
  message?: string;
}

export interface MockPaymentRequest {
  orderId: number;
  amount: number;
  paymentMethod: string;
}

export interface MockPaymentCallback {
  transactionId: string;
  status: 'SUCCESS' | 'FAILED';
}
