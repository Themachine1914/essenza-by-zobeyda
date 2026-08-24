export type PaymentMethodId = "paypal" | "zelle";
export type PaymentStatus = "paid" | "pending_verification" | "verified" | "failed";
export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface OrderLineItem {
  productId: string;
  name: string;
  price: number | null;
  qty: number;
  image?: string;
}

export interface Customer {
  name: string;
  email: string;
  phone: string;
  address: {
    line1: string;
    line2?: string;
    city: string;
    state: string;
    zip: string;
  };
}

export interface ZelleProof {
  fileUrl: string;
  fileName: string;
  submittedAt: string;
}

export interface Order {
  id?: string;
  items: OrderLineItem[];
  subtotal: number | null;
  shipping: number | null;
  total: number | null;
  pricesPending: boolean;
  customer: Customer;
  paymentMethod: PaymentMethodId;
  paymentStatus: PaymentStatus;
  zelleProof?: ZelleProof;
  notes?: string;
  status: OrderStatus;
  createdAt: string;
}
