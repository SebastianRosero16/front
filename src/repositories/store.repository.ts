import { apiClient } from '@/config/api-client';
import type { 
  Product, 
  ProductCreatePayload, 
  ProductUpdatePayload, 
  StoreStatistics 
} from '@/models';

export class StoreRepository {
  // Create product
  async createProduct(payload: ProductCreatePayload): Promise<Product> {
    const { data } = await apiClient.post<Product>('/stores/products', payload);
    return data;
  }

  // Get all products
  async getProducts(): Promise<Product[]> {
    const { data } = await apiClient.get<Product[]>('/stores/products');
    return data;
  }

  // Get my products (seller)
  async getMyProducts(): Promise<Product[]> {
    const { data } = await apiClient.get<Product[]>('/stores/products/my-products');
    return data;
  }

  // Get product by ID
  async getProductById(productId: number): Promise<Product> {
    const { data } = await apiClient.get<Product>(`/stores/products/${productId}`);
    return data;
  }

  // Update product
  async updateProduct(productId: number, payload: ProductUpdatePayload): Promise<Product> {
    const { data } = await apiClient.put<Product>(
      `/stores/products/${productId}`, 
      payload
    );
    return data;
  }

  // Delete product
  async deleteProduct(productId: number): Promise<void> {
    await apiClient.delete(`/stores/products/${productId}`);
  }

  // Update stock
  async updateStock(productId: number, quantity: number): Promise<Product> {
    const { data } = await apiClient.patch<Product>(
      `/stores/products/${productId}/stock`,
      null,
      { params: { quantity } }
    );
    return data;
  }

  // Get statistics
  async getStatistics(): Promise<StoreStatistics> {
    const { data } = await apiClient.get<StoreStatistics>('/stores/statistics');
    return data;
  }
}

export const storeRepository = new StoreRepository();
