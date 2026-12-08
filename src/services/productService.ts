import { apiRequest } from "./apiClient";
import type { ApiResult } from "@/types/api";
import type {
  DummyJsonProductsResponse,
  Product,
  ProductResponse,
} from "@/types/product";

function transformProductResponse(item: ProductResponse): Product {
  return {
    id: item.id,
    name: item.title,
    category: item.category,
    price: Math.round(item.price * 100),
    rating: item.rating ?? 0,
    imageUrl: item.thumbnail || item.images?.[0] || "",
    description: item.description,
  };
}

class ProductService {
  private readonly baseUrl = "https://dummyjson.com";

  /**
   * GET /products/category-list - Directly returns ApiResult<string[]>
   */
  async getCategories(options?: RequestInit): Promise<ApiResult<string[]>> {
    return apiRequest<string[]>(
      `${this.baseUrl}/products/category-list`,
      options
    );
  }

  /**
   * GET /products?limit=0 - Returns all products as ApiResult without throwing
   */
  async getProducts(
    options?: RequestInit
  ): Promise<ApiResult<{ products: Product[]; totalRecords: number }>> {
    const res = await apiRequest<DummyJsonProductsResponse>(
      `${this.baseUrl}/products?limit=0`,
      options
    );

    if (!res.success) {
      return res;
    }

    const products = res.data.products.map(transformProductResponse);

    return {
      success: true,
      data: {
        products,
        totalRecords: res.data.total,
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
