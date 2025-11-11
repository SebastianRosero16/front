import { recommendationRepository } from '@/repositories';
import type { 
  Recommendation, 
  RecommendationCreatePayload, 
  PriceComparison 
} from '@/models';

export class RecommendationService {
  async createRecommendation(payload: RecommendationCreatePayload): Promise<Recommendation> {
    return await recommendationRepository.createRecommendation(payload);
  }

  async getRecommendationsByCrop(cropId: number): Promise<Recommendation[]> {
    return await recommendationRepository.getRecommendationsByCrop(cropId);
  }

  async comparePrices(productName: string): Promise<PriceComparison> {
    return await recommendationRepository.comparePrices(productName);
  }
}

export const recommendationService = new RecommendationService();
