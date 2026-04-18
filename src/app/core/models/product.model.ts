export type Category = 'offers' | 'bestsellers' | 'trays' | 'grilled' | 'sandwiches';

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  image: string;
  category: Category;
  hasDiscount: boolean;
  discountPercent?: number;
  priceLabel?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CategoryInfo {
  key: Category;
  nameAr: string;
  fragment: string;
}

export interface DeliveryForm {
  name: string;
  address: string;
  phone: string;
}