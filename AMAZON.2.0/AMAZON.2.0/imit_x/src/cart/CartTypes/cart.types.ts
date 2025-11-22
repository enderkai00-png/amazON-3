// Tipos para el carrito
export interface CartItem {
  id: string;
  product_id: string;
  title: string;
  price: number;
  quantity: number;
  image?: string;
}
