import { ProductsPageData, Product, PaymentMethod } from "./_models";
import { productsData } from "@/fake-db/products/data";

/**
 * Products Service
 * Handles product catalog and payment methods
 */
class ProductsService {
  /**
   * Get all products data
   */
  async getProductsData(): Promise<ProductsPageData> {
    await new Promise((resolve) => setTimeout(resolve, 100));
    return productsData;
  }

  /**
   * Get all products
   */
  async getProducts(): Promise<Product[]> {
    const data = await this.getProductsData();
    return data.products;
  }

  /**
   * Get product by slug
   */
  async getProductBySlug(slug: string): Promise<Product | undefined> {
    const data = await this.getProductsData();
    return data.products.find((product) => product.slug === slug);
  }

  /**
   * Get all payment methods
   */
  async getPaymentMethods(): Promise<PaymentMethod[]> {
    const data = await this.getProductsData();
    return data.paymentMethods;
  }

  /**
   * Get payment methods by category
   */
  async getPaymentMethodsByCategory(
    category: string
  ): Promise<PaymentMethod[]> {
    const data = await this.getProductsData();
    return data.paymentMethods.filter((method) => method.category === category);
  }

  /**
   * Get active payment methods only
   */
  async getActivePaymentMethods(): Promise<PaymentMethod[]> {
    const data = await this.getProductsData();
    return data.paymentMethods.filter((method) => method.active);
  }
}

export const productsService = new ProductsService();

