export interface Product {
  id: string;
  name: string;
  price: string;
  sale?: string;
  Stock: string;
  Size: string;
  colors: string;
  code: string;
  material: string;
  description?: string;
  care?: string;
  img1?: string;
  img2?: string;
} 

export interface Collection {
  id: string;
  name: string;
  description: string;
  img?: string;
}

export interface CartItem {
  code: string;
  title: string;
  size: string;
  color: { name: string; code: string };
  quantity: number;
  price: number;
  image: string;
  selectedSize: string;
  selectedColor: { name: string; code: string };
  selected?: boolean;
} 

export interface OrderInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  paymentMethod: string;
  items: any[];
  total: number;
  discount: number;
}

export interface User {
  username: string;
  email: string;
  password: string;
}
