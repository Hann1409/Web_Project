import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../service/cart.service';
import { CartItem } from '../models/product.interface';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];

  constructor(private router: Router, private cartService: CartService) {}

  ngOnInit(): void {
    // Clear items when the component initializes
    this.clearCart();

    // Load items from localStorage if available
    const storedItems = localStorage.getItem('cartItems');
    if (storedItems) {
      this.items = JSON.parse(storedItems);
    }

    // Subscribe to cart items from the service
    this.cartService.cartItems$.subscribe(items => {
      this.items = items;
      // Update localStorage whenever items change
      localStorage.setItem('cartItems', JSON.stringify(this.items));
    });
  }

  removeItem(index: number): void {
    this.items.splice(index, 1);
    localStorage.setItem('cartItems', JSON.stringify(this.items)); // Update localStorage
  }

  getTotalPrice(): number {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  }

  continueShopping(): void {
    this.router.navigate(['/']);
  }

  checkout(): void {
    // Save the current items to local storage before navigating
    localStorage.setItem('checkoutProducts', JSON.stringify(this.items));
    this.clearCart(); // Clear cart after successful checkout
    this.router.navigate(['/pay']);
  }

  private clearCart(): void {
    this.items = []; // Clear the items array
    localStorage.removeItem('cartItems'); // Clear localStorage
  }

  increaseQuantity(item: any) {
    item.quantity++;
    localStorage.setItem('cartItems', JSON.stringify(this.items)); // Update localStorage
  }

  decreaseQuantity(item: any) {
    if (item.quantity > 1) {
      item.quantity--;
      localStorage.setItem('cartItems', JSON.stringify(this.items)); // Update localStorage
    }
  }

  getTotalQuantity(): number {
    return this.items.reduce((total, item) => total + item.quantity, 0);
  }

  toggleSelectAll(event: any): void {
    const isChecked = event.target.checked;
    this.items.forEach(item => item.selected = isChecked);
  }

  removeSelectedItems(): void {
    this.items = this.items.filter(item => !item.selected);
    localStorage.setItem('cartItems', JSON.stringify(this.items));
  }
}