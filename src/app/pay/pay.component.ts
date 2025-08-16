import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem, OrderInfo } from '../models/product.interface';

@Component({
  selector: 'app-pay',
  standalone: false,
  templateUrl: './pay.component.html',
  styleUrls: ['./pay.component.css']
})
export class PayComponent implements OnInit {
  orderInfo: OrderInfo = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: '',
    items: [],
    total: 0,
    discount: 0
  };

  checkoutProducts: CartItem[] = [];
  discountCode: string = '';
  showConfirmation: boolean = false;
  totalQuantity: number = 0;
  subtotal: number = 0;
  totalPrice: number = 0;
  orderNumber: string = '';
  orderDate: Date = new Date();

  constructor(private router: Router) {}

  ngOnInit() {
    this.loadCheckoutItems();
    this.calculateTotals();
  }

  loadCheckoutItems() {
    const items = localStorage.getItem('checkoutProducts');
    if (items) {
      this.checkoutProducts = JSON.parse(items);
    }
  }

  calculateTotals() {
    this.totalQuantity = this.checkoutProducts.reduce((sum, product) => sum + product.quantity, 0);
    this.subtotal = this.checkoutProducts.reduce((sum, product) => sum + (product.price * product.quantity), 0);
    this.totalPrice = this.subtotal - this.orderInfo.discount;
  }

  formatPrice(price: number): string {
    return price.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  }

  applyDiscount() {
    if (this.discountCode === "GIAM50") {
      this.orderInfo.discount = 50000;
      this.calculateTotals();
    } else {
      alert("Mã giảm giá không hợp lệ!");
    }
  }

  validateForm(): boolean {
    if (!this.orderInfo.firstName || !this.orderInfo.lastName || 
        !this.orderInfo.email || !this.orderInfo.phone || 
        !this.orderInfo.address || !this.orderInfo.paymentMethod) {
      alert('Vui lòng điền đầy đủ thông tin!');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.orderInfo.email)) {
      alert('Email không hợp lệ!');
      return false;
    }

    const phoneRegex = /(84|0[3|5|7|8|9])+([0-9]{8})\b/;
    if (!phoneRegex.test(this.orderInfo.phone)) {
      alert('Số điện thoại không hợp lệ!');
      return false;
    }

    return true;
  }

  generateOrderNumber(): string {
    return Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
  }

  completeOrder() {
    if (!this.validateForm()) {
      return;
    }

    this.orderNumber = this.generateOrderNumber();
    this.orderDate = new Date();

    const orderDetails = {
      orderNumber: this.orderNumber,
      orderDate: this.orderDate.toISOString(),
      ...this.orderInfo,
      products: this.checkoutProducts,
      subtotal: this.subtotal,
      discount: this.orderInfo.discount,
      total: this.totalPrice,
      status: 'Đang xử lý'
    };

    // Lưu vào order history
    const orderHistory = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    orderHistory.push(orderDetails);
    localStorage.setItem('orderHistory', JSON.stringify(orderHistory));

    // Xóa giỏ hàng
    localStorage.removeItem('cart');
    localStorage.removeItem('checkoutProducts');

    // Hiển thị popup
    this.showConfirmation = true;
  }

  closePopup() {
    this.showConfirmation = false;
    this.router.navigate(['/']);
  }

  continueShopping() {
    this.showConfirmation = false;
    this.router.navigate(['/']);
  }
}
