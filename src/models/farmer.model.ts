export interface Crop {
  id: number;
  name: string;
  description?: string;
  plantingDate: string;
  harvestDate?: string;
  area: number;
  location?: string;
  status: 'PLANTED' | 'GROWING' | 'HARVESTED' | 'FAILED';
  userId: number;
  createdAt: string;
  updatedAt: string;
}

export interface CropCreatePayload {
  name: string;
  description?: string;
  plantingDate: string;
  harvestDate?: string;
  area: number;
  location?: string;
  status: 'PLANTED' | 'GROWING' | 'HARVESTED' | 'FAILED';
}

export interface CropUpdatePayload extends Partial<CropCreatePayload> {}

export interface CropAnalysisRequest {
  cropId: number;
  imageUrl?: string;
  notes?: string;
}

export interface CropAnalysisResponse {
  cropId: number;
  analysis: string;
  recommendations: string[];
  healthStatus: string;
  analyzedAt: string;
}
