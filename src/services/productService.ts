import { apiRequest } from "./apiClient";
import type { ApiResult } from "@/types/api";
import type { Product, ProductResponse } from "@/types/product";

function transformProductResponse(item: ProductResponse): Product {
  return {
    id: item.id,
    name: item.title,
    category: item.category,
    price: Math.round(item.price * 100),
    rating: item.rating?.rate ?? 0,
    imageUrl: item.image,
    description: item.description,
  };
}

class ProductService {
  private readonly baseUrl = "https://fakestoreapi.com";

  /**
   * GET /products/categories - Directly returns ApiResult<string[]>
   */
  async getCategories(options?: RequestInit): Promise<ApiResult<string[]>> {
    return apiRequest<string[]>(`${this.baseUrl}/products/categories`, options);
  }

  /**
   * GET /products - Returns ApiResult without throwing
   */
  async getProducts(
    options?: RequestInit
  ): Promise<ApiResult<{ products: Product[]; totalRecords: number }>> {
    const res = await apiRequest<ProductResponse[]>(
      `${this.baseUrl}/products`,
      options
    );

    if (!res.success) {
      return res;
    }

    const products = res.data.map(transformProductResponse);

    return {
      success: true,
      data: {
        products,
        totalRecords: products.length,
      },
    };
  }

  /**
   * GET /products/:id - Returns ApiResult<Product>
   */
  async getProductById(
    id: number | string,
    options?: RequestInit
  ): Promise<ApiResult<Product>> {
    const res = await apiRequest<ProductResponse>(
      `${this.baseUrl}/products/${id}`,
      options
    );

    if (!res.success) {
      return res;
    }

    return {
      success: true,
      data: transformProductResponse(res.data),
    };
  }
}

export const productService = new ProductService();
