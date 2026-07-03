export type ProductVariant = {
  id: string;
  productId: string;
  title: string;
  sku?: string;
  color?: string;
  size?: string;
  price: number;
  compareAtPrice?: number;
  inventoryQuantity: number;
};

export type Product = {
  id: string;
  title: string;
  slug: string;
  description?: string;
  categoryId?: string;
  isActive: boolean;
  variants: ProductVariant[];
};

export type Category = {
  id: string;
  title: string;
  slug: string;
};
