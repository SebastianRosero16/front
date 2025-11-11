import { paymentRepository } from '@/repositories';
import type { 
  Payment, 
  PaymentCreatePayload, 
  PaymentTransaction,
  PaymentStatusResponse 
} from '@/models';

export class PaymentService {
  async createPayment(payload: PaymentCreatePayload): Promise<Payment> {
    return await paymentRepository.createPayment(payload);
  }

  async getPaymentsByOrder(orderId: number): Promise<Payment[]> {
    return await paymentRepository.getPaymentsByOrder(orderId);
  }

  async getPaymentByTransaction(transactionId: string): Promise<Payment> {
    return await paymentRepository.getPaymentByTransaction(transactionId);
  }

  async getPaymentStatus(transactionId: string): Promise<PaymentStatusResponse> {
    return await paymentRepository.getPaymentStatus(transactionId);
  }

  async cancelPayment(transactionId: string): Promise<void> {
    return await paymentRepository.cancelPayment(transactionId);
  }

  async getTransactionsByPayment(paymentId: number): Promise<PaymentTransaction[]> {
    return await paymentRepository.getTransactionsByPayment(paymentId);
  }

  // Mock payment methods
  async createMockPayment(
    orderId: number, 
    amount: number, 
    paymentMethod: string
  ): Promise<PaymentTransaction> {
    return await paymentRepository.createMockPayment(orderId, amount, paymentMethod);
  }

  async getMockPaymentStatus(transactionId: string): Promise<PaymentStatusResponse> {
    return await paymentRepository.getMockPaymentStatus(transactionId);
  }

  async mockPaymentCallback(transactionId: string, status: string): Promise<void> {
    return await paymentRepository.mockPaymentCallback(transactionId, status);
  }
}

export const paymentService = new PaymentService();
