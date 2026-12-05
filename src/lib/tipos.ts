export interface Producto {
  id: number;
  name: string;
  description: string | null;
  price: number;
  stock: number;
  image_url: string | null;
}

export interface Pedido {
  id: number;
  status: "pending" | "paid" | "cancelled";
  total: number;
  created_at: string;
  items: { product_id: number; product_name: string; unit_price: number; quantity: number }[];
}

export interface Pagina<T> {
  data: T[];
  meta: { current_page: number; last_page: number; total: number };
}

export interface Sesion {
  access_token: string;
  expires_in: number;
}

/** Lo que devuelve una Server Action cuando algo sale mal. */
export interface EstadoFormulario {
  mensaje?: string;
  errores?: Record<string, string[]>;
  valores?: Record<string, string>;
}
