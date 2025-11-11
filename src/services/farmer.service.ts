import { farmerRepository } from '@/repositories';
import type { 
  Crop, 
  CropCreatePayload, 
  CropUpdatePayload,
  CropAnalysisResponse 
} from '@/models';

export class FarmerService {
  async createCrop(payload: CropCreatePayload): Promise<Crop> {
    return await farmerRepository.createCrop(payload);
  }

  async getAllCrops(): Promise<Crop[]> {
    return await farmerRepository.getCrops();
  }

  async getCropById(cropId: number): Promise<Crop> {
    return await farmerRepository.getCropById(cropId);
  }

  async updateCrop(cropId: number, payload: CropUpdatePayload): Promise<Crop> {
    return await farmerRepository.updateCrop(cropId, payload);
  }

  async deleteCrop(cropId: number): Promise<void> {
    return await farmerRepository.deleteCrop(cropId);
  }

  async analyzeCrop(cropId: number): Promise<CropAnalysisResponse> {
    return await farmerRepository.analyzeCrop(cropId);
  }
}

export const farmerService = new FarmerService();
