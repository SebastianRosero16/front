import { apiClient } from '@/config/api-client';
import type { 
  Crop, 
  CropCreatePayload, 
  CropUpdatePayload, 
  CropAnalysisResponse 
} from '@/models';

export class FarmerRepository {
  // Create crop
  async createCrop(payload: CropCreatePayload): Promise<Crop> {
    const { data } = await apiClient.post<Crop>('/farmers/crops', payload);
    return data;
  }

  // Get all crops
  async getCrops(): Promise<Crop[]> {
    const { data } = await apiClient.get<Crop[]>('/farmers/crops');
    return data;
  }

  // Get crop by ID
  async getCropById(cropId: number): Promise<Crop> {
    const { data } = await apiClient.get<Crop>(`/farmers/crops/${cropId}`);
    return data;
  }

  // Update crop
  async updateCrop(cropId: number, payload: CropUpdatePayload): Promise<Crop> {
    const { data } = await apiClient.put<Crop>(`/farmers/crops/${cropId}`, payload);
    return data;
  }

  // Delete crop
  async deleteCrop(cropId: number): Promise<void> {
    await apiClient.delete(`/farmers/crops/${cropId}`);
  }

  // Analyze crop
  async analyzeCrop(cropId: number): Promise<CropAnalysisResponse> {
    const { data } = await apiClient.post<CropAnalysisResponse>(
      `/farmers/crops/${cropId}/analyze`
    );
    return data;
  }
}

export const farmerRepository = new FarmerRepository();
