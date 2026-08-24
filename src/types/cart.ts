import type { Product } from "./product";

export interface CartLine {
  product: Product;
  qty: number;
}
