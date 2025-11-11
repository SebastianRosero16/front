import { orderRepository } from '@/repositories';
import type { Order, OrderCreatePayload } from '@/models';

export class OrderService {
  async createOrder(payload: OrderCreatePayload): Promise<Order> {
    return await orderRepository.createOrder(payload);
  }

  async getAllOrders(): Promise<Order[]> {
    return await orderRepository.getOrders();
  }

  async getOrderById(orderId: number): Promise<Order> {
    return await orderRepository.getOrderById(orderId);
  }

  async getOrderByNumber(orderNumber: string): Promise<Order> {
    return await orderRepository.getOrderByNumber(orderNumber);
  }

  async updateOrderStatus(
    orderId: number, 
    status: 'PENDING' | 'CONFIRMED' | 'PROCESSING' | 'SHIPPED' | 'DELIVERED' | 'CANCELLED'
  ): Promise<Order> {
    return await orderRepository.updateOrderStatus(orderId, status);
  }
}

export const orderService = new OrderService();
