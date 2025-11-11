import { apiClient } from '@/config/api-client';
import type { 
  Payment, 
  PaymentCreatePayload, 
  PaymentTransaction, 
  PaymentStatusResponse
} from '@/models';

export class PaymentRepository {
  // Create payment
  async createPayment(payload: PaymentCreatePayload): Promise<Payment> {
    const { data } = await apiClient.post<Payment>('/payments', payload);
    return data;
  }

  // Get payments by order
  async getPaymentsByOrder(orderId: number): Promise<Payment[]> {
    const { data } = await apiClient.get<Payment[]>(`/payments/order/${orderId}`);
    return data;
  }

  // Get payment by transaction
  async getPaymentByTransaction(transactionId: string): Promise<Payment> {
    const { data } = await apiClient.get<Payment>(`/payments/transaction/${transactionId}`);
    return data;
  }

  // Get payment status
  async getPaymentStatus(transactionId: string): Promise<PaymentStatusResponse> {
    const { data } = await apiClient.get<PaymentStatusResponse>(
      `/payments/status/${transactionId}`
    );
    return data;
  }

  // Cancel payment
  async cancelPayment(transactionId: string): Promise<void> {
    await apiClient.post(`/payments/cancel/${transactionId}`);
  }

  // Get transactions by payment
  async getTransactionsByPayment(paymentId: number): Promise<PaymentTransaction[]> {
    const { data } = await apiClient.get<PaymentTransaction[]>(
      `/payments/${paymentId}/transactions`
    );
    return data;
  }

  // Mock payment - create
  async createMockPayment(
    orderId: number, 
    amount: number, 
    paymentMethod: string
  ): Promise<PaymentTransaction> {
    const { data } = await apiClient.post<PaymentTransaction>(
      '/payments/mock/create',
      null,
      { params: { orderId, amount, paymentMethod } }
    );
    return data;
  }

  // Mock payment - get status
  async getMockPaymentStatus(transactionId: string): Promise<PaymentStatusResponse> {
    const { data } = await apiClient.get<PaymentStatusResponse>(
      `/payments/mock/status/${transactionId}`
    );
    return data;
  }

  // Mock payment - callback
  async mockPaymentCallback(transactionId: string, status: string): Promise<void> {
    await apiClient.post(
      '/payments/mock/callback',
      null,
      { params: { transactionId, status } }
    );
  }
}

export const paymentRepository = new PaymentRepository();
