import { storeRepository } from '@/repositories';
import type { 
  Product, 
  ProductCreatePayload, 
  ProductUpdatePayload, 
  StoreStatistics 
} from '@/models';

export class StoreService {
  async createProduct(payload: ProductCreatePayload): Promise<Product> {
    return await storeRepository.createProduct(payload);
  }

  async getAllProducts(): Promise<Product[]> {
    return await storeRepository.getProducts();
  }

  async getMyProducts(): Promise<Product[]> {
    return await storeRepository.getMyProducts();
  }

  async getProductById(productId: number): Promise<Product> {
    return await storeRepository.getProductById(productId);
  }

  async updateProduct(productId: number, payload: ProductUpdatePayload): Promise<Product> {
    return await storeRepository.updateProduct(productId, payload);
  }

  async deleteProduct(productId: number): Promise<void> {
    return await storeRepository.deleteProduct(productId);
  }

  async updateStock(productId: number, quantity: number): Promise<Product> {
    return await storeRepository.updateStock(productId, quantity);
  }

  async getStatistics(): Promise<StoreStatistics> {
    return await storeRepository.getStatistics();
  }
}

export const storeService = new StoreService();
