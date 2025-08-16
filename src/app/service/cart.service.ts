import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem } from '../models/product.interface';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private items: CartItem[] = [];
  private cartItemsSubject = new BehaviorSubject<CartItem[]>(this.items);
  cartItems$ = this.cartItemsSubject.asObservable();

  constructor() {
    // Khôi phục giỏ hàng từ localStorage khi khởi tạo service
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      this.items = JSON.parse(savedCart);
      this.cartItemsSubject.next(this.items);
    }
  }

  addItem(item: CartItem) {
    this.items.push(item);
    this.cartItemsSubject.next(this.items);
  }

  removeItem(index: number) {
    this.items.splice(index, 1);
    this.cartItemsSubject.next(this.items);
  }

  getCartCount(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  addToCart(item: CartItem): void {
    this.items.push(item);
    this.cartItemsSubject.next(this.items);
    localStorage.setItem('cartItems', JSON.stringify(this.items));
  }

  removeFromCart(index: number) {
    const currentItems = this.items;
    currentItems.splice(index, 1);
    this.cartItemsSubject.next([...currentItems]);
    this.saveCart();
  }

  updateQuantity(index: number, quantity: number) {
    const currentItems = this.items;
    if (quantity > 0) {
      currentItems[index].quantity = quantity;
      this.cartItemsSubject.next([...currentItems]);
      this.saveCart();
    }
  }

  clearCart() {
    this.items = [];
    this.cartItemsSubject.next([]);
    localStorage.removeItem('cart');
  }

  getTotal(): number {
    return this.items.reduce((total, item) => {
      // Đảm bảo price được chuyển đổi thành number
      const price = typeof item.price === 'string' ? parseFloat(item.price) : Number(item.price);
      return total + (price * item.quantity);
    }, 0);
  }

  private saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  }
} 

