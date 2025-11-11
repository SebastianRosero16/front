import { apiClient } from '@/config/api-client';
import type { 
  Recommendation, 
  RecommendationCreatePayload, 
  PriceComparison 
} from '@/models';

export class RecommendationRepository {
  // Create recommendation
  async createRecommendation(payload: RecommendationCreatePayload): Promise<Recommendation> {
    const { data } = await apiClient.post<Recommendation>('/recommendations', payload);
    return data;
  }

  // Get recommendations by crop
  async getRecommendationsByCrop(cropId: number): Promise<Recommendation[]> {
    const { data } = await apiClient.get<Recommendation[]>(
      `/recommendations/crop/${cropId}`
    );
    return data;
  }

  // Compare prices
  async comparePrices(productName: string): Promise<PriceComparison> {
    const { data } = await apiClient.get<PriceComparison>(
      '/recommendations/compare-prices',
      { params: { productName } }
    );
    return data;
  }
}

export const recommendationRepository = new RecommendationRepository();
