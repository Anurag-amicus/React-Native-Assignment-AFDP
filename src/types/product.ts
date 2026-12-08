export interface ProductResponse {
  id: number;
  title: string;
  price: number;
  description: string;
  category: string;
  thumbnail: string;
  images?: string[];
  rating?: number;
}

export interface DummyJsonProductsResponse {
  products: ProductResponse[];
  total: number;
  skip: number;
  limit: number;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  rating: number;
  imageUrl: string;
  description?: string;
}
