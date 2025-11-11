import React, { useState, useEffect } from 'react';
import { orderService } from '@/services';
import type { Order } from '@/models';
import { Card, Table, Badge, Select } from '@/components';
import './OrdersPage.css';

export const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await orderService.getAllOrders();
      setOrders(data);
    } catch (error) {
      console.error('Error loading orders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (orderId: number, newStatus: string) => {
    try {
      await orderService.updateOrderStatus(orderId, newStatus as any);
      loadOrders();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'error' | 'info'> = {
      PENDING: 'warning',
      CONFIRMED: 'info',
      PROCESSING: 'info',
      SHIPPED: 'info',
      DELIVERED: 'success',
      CANCELLED: 'error'
    };
    return <Badge variant={variants[status] || 'default' as any}>{status}</Badge>;
  };

  const columns = [
    { header: 'Order #', accessor: 'orderNumber' as keyof Order },
    { 
      header: 'Status', 
      accessor: ((order: Order) => getStatusBadge(order.status)) as any
    },
    { 
      header: 'Total', 
      accessor: ((order: Order) => `$${order.totalAmount.toFixed(2)}`) as any
    },
    { 
      header: 'Items', 
      accessor: ((order: Order) => order.items.length) as any
    },
    { 
      header: 'Date', 
      accessor: ((order: Order) => new Date(order.createdAt).toLocaleDateString()) as any
    },
    { 
      header: 'Actions', 
      accessor: ((order: Order) => (
        <Select
          value={order.status}
          onChange={(e) => handleStatusChange(order.id, e.target.value)}
          options={[
            { value: 'PENDING', label: 'Pending' },
            { value: 'CONFIRMED', label: 'Confirmed' },
            { value: 'PROCESSING', label: 'Processing' },
            { value: 'SHIPPED', label: 'Shipped' },
            { value: 'DELIVERED', label: 'Delivered' },
            { value: 'CANCELLED', label: 'Cancelled' }
          ]}
        />
      )) as any
    }
  ];

  return (
    <div className="orders-page">
      <div className="container">
        <div className="page-header">
          <div>
            <h1 className="page-title">Orders Management</h1>
            <p className="page-subtitle">View and manage all orders</p>
          </div>
        </div>

        <Card>
          <Table
            data={orders}
            columns={columns}
            loading={loading}
            emptyMessage="No orders found."
          />
        </Card>
      </div>
    </div>
  );
};
