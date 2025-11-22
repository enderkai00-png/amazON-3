// Tipos para productos
export interface Product {
  id: string;
  seller_id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  image?: string;
  created_at: string;
  updated_at: string;
}
