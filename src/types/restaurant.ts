export type MenuCategoryId =
  | 'barchasi'
  | 'milliy'
  | 'yevropa'
  | 'kaboblar'
  | 'salatlar'
  | 'ichimliklar'
  | 'shirinliklar';

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: Exclude<MenuCategoryId, 'barchasi'>;
  categoryLabel: string;
  description: string;
  price: number;
  weight?: string;
  prepTime?: string;
  image?: string;
  featured?: boolean;
  chefNote?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
}

export type FulfillmentType = 'delivery' | 'pickup';

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  customerName: string;
  phone: string;
  fulfillment: FulfillmentType;
  address: string;
  note: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
}

export interface ReservationRecord {
  code: string;
  fullName: string;
  phone: string;
  date: string;
  time: string;
  guests: string;
  hall: string;
  notes: string;
  createdAt: string;
}
