export interface Recommendation {
  id: number;
  cropId: number;
  title: string;
  description: string;
  category: 'FERTILIZER' | 'PEST_CONTROL' | 'IRRIGATION' | 'HARVEST' | 'GENERAL';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: 'PENDING' | 'IN_PROGRESS' | 'COMPLETED' | 'DISMISSED';
  createdAt: string;
  updatedAt: string;
}

export interface RecommendationCreatePayload {
  cropId: number;
  title: string;
  description: string;
  category: 'FERTILIZER' | 'PEST_CONTROL' | 'IRRIGATION' | 'HARVEST' | 'GENERAL';
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
}

export interface PriceComparison {
  productName: string;
  stores: StorePrice[];
  averagePrice: number;
  minPrice: number;
  maxPrice: number;
}

export interface StorePrice {
  storeId: number;
  storeName: string;
  price: number;
  stock: number;
  available: boolean;
}
