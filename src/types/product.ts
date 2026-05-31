// src/types/product.ts
export interface Product {
  _id: string | number;
  name: string;
  price: number;
  description: string;
  colors?: string[]; // string array
}