export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
  sellerId: number;
  sellerName?: string;
  available: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProductCreatePayload {
  name: string;
  description?: string;
  price: number;
  stock: number;
  category: string;
  imageUrl?: string;
}

export interface ProductUpdatePayload extends Partial<ProductCreatePayload> {}

export interface StockUpdatePayload {
  quantity: number;
}

export interface StoreStatistics {
  totalProducts: number;
  totalSales: number;
  totalRevenue: number;
  averageOrderValue: number;
  topSellingProducts: TopProduct[];
  recentOrders: number;
  lowStockProducts: number;
}

export interface TopProduct {
  productId: number;
  productName: string;
  totalSold: number;
  revenue: number;
}
