import { apiClient } from '@/config/api-client';
import type { Order, OrderCreatePayload } from '@/models';

export class OrderRepository {
  // Create order
  async createOrder(payload: OrderCreatePayload): Promise<Order> {
    const { data } = await apiClient.post<Order>('/orders', payload);
    return data;
  }

  // Get all orders
  async getOrders(): Promise<Order[]> {
    const { data } = await apiClient.get<Order[]>('/orders');
    return data;
  }

  // Get order by ID
  async getOrderById(orderId: number): Promise<Order> {
    const { data } = await apiClient.get<Order>(`/orders/${orderId}`);
    return data;
  }

  // Get order by number
  async getOrderByNumber(orderNumber: string): Promise<Order> {
    const { data } = await apiClient.get<Order>(`/orders/number/${orderNumber}`);
    return data;
  }

  // Update order status
  async updateOrderStatus(
    orderId: number, 
    status: string
  ): Promise<Order> {
    const { data } = await apiClient.patch<Order>(
      `/orders/${orderId}/status`,
      null,
      { params: { status } }
    );
    return data;
  }
}

export const orderRepository = new OrderRepository();
