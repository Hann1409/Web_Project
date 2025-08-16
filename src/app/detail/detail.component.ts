import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product, CartItem } from '../models/product.interface';
import { TopService } from '../service/top.service';
import { BasService } from '../service/bas.service';
import { DressService } from '../service/dress.service';
import { HotService } from '../service/hot.service';
import { SaleService } from '../service/sale.service';
import { CartService } from '../service/cart.service';

interface ColorOption {
  name: string;
  code: string;
}

@Component({
  selector: 'app-detail',
  standalone: false,
  templateUrl: './detail.component.html',
  styleUrl: './detail.component.css'
})
export class DetailComponent implements OnInit {
  product: Product | null = null;
  selectedImage: string = '';
  selectedColor: ColorOption | null = null;
  selectedSize: string = '';
  quantity: number = 1;
  activeTab: string = 'description';
  zoomPosition = { x: 0, y: 0 };
  products: Product[] = [];
  currentImage: string = '';
  isLoading: boolean = true;
  error: string | null = null;
  showNotification: boolean = false;
  colorOptions: ColorOption[] = [];
  productImages: string[] = [];
  showSizeGuide: boolean = false;
  showConfirmationPopup: boolean = false;
  notificationMessage: string = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private topService: TopService,
    private basService: BasService,
    private dressService: DressService,
    private hotService: HotService,
    private saleService: SaleService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      const productId = params['id'];
      if (productId) {
        this.loadProduct(productId);
      }
    });
  }

  private loadProduct(productId: string): void {
    this.isLoading = true;
    this.error = null;

    // Try to find the product in each service
    const services = [
      this.topService.getTopProducts(),
      this.basService.getBasProducts(),
      this.dressService.getDressProducts(),
      this.hotService.getHotProducts(),
      this.saleService.getSaleProducts()
    ];

    // Subscribe to each service and find the product
    services.forEach(service => {
      service.subscribe({
        next: (products) => {
          if (!this.product) {
            const foundProduct = products.find(p => p.id === productId);
            if (foundProduct) {
              this.product = foundProduct;
              this.currentImage = foundProduct.img1 || '';
              this.setupColorOptions(foundProduct.colors);
              this.productImages = [
                foundProduct.img1,
                foundProduct.img2,
                foundProduct.img3,
                foundProduct.img4
              ].filter(img => img);
              this.isLoading = false;
            }
          }
        },
        error: (err) => {
          console.error('Error loading product:', err);
          if (!this.product) {
            this.error = 'Không thể tải thông tin sản phẩm. Vui lòng thử lại sau.';
            this.isLoading = false;
          }
        }
      });
    });
  }

  private setupColorOptions(colors: string): void {
    if (!colors || !this.product) return;
    
    // Tách các màu bằng dấu /
    const colorNames = colors.split('/');
    const codes = this.product.code.split('/');
    
    this.colorOptions = colorNames.map((name, index) => ({
      name: name.trim(),
      code: codes[index]?.trim() || '#000000' // Sử dụng mã màu tương ứng hoặc màu đen nếu không có
    }));

    if (this.colorOptions.length > 0) {
      this.selectColor(this.colorOptions[0]);
    }
  }

  changeImage(image: string): void {
    this.currentImage = image;
  }

  selectColor(color: ColorOption): void {
    this.selectedColor = color;
  }

  selectSize(size: string): void {
    this.selectedSize = size;
  }

  incrementQuantity(): void {
    this.quantity++;
  }

  decrementQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  changeTab(tab: string): void {
    this.activeTab = tab;
  }

  addToCart(): void {
    if (!this.selectedSize) {
      alert('Vui lòng chọn kích thước');
      return;
    }
    if (!this.selectedColor) {
      alert('Vui lòng chọn màu sắc');
      return;
    }
    if (this.product) {
      const price = this.product.sale ? Number(this.product.sale) : Number(this.product.price);
      const cartItem: CartItem = {
        code: this.product.code,
        title: this.product.name,
        size: this.selectedSize,
        color: this.selectedColor,
        image: this.currentImage,
        selectedSize: this.selectedSize,
        selectedColor: this.selectedColor,
        quantity: this.quantity,
        price: price
      };
      
      this.cartService.addToCart(cartItem);
      this.showNotification = true;
      this.notificationMessage = `Đã thêm ${this.quantity} ${this.product.name} vào giỏ hàng với giá ${price} VNĐ.`;
      
      setTimeout(() => {
        this.hideNotification();
      }, 3000);
    }
  }

  pay(): void {
    this.hideNotification();
    
    // Add the item to the cart before navigating
    if (!this.selectedSize) {
      alert('Vui lòng chọn kích thước');
      return;
    }
    if (!this.selectedColor) {
      alert('Vui lòng chọn màu sắc');
      return;
    }
    if (this.product) {
      const price = this.product.sale ? Number(this.product.sale) : Number(this.product.price);
      const cartItem: CartItem = {
        code: this.product.code,
        title: this.product.name,
        size: this.selectedSize,
        color: this.selectedColor,
        image: this.currentImage,
        selectedSize: this.selectedSize,
        selectedColor: this.selectedColor,
        quantity: this.quantity,
        price: price
      };
      
      this.cartService.addToCart(cartItem);
      this.showNotification = true;
      setTimeout(() => {
        this.hideNotification();
        // Navigate to the cart after a short delay
        this.router.navigate(['/cart']);
      });
    }
  }

  viewCart(): void {
    this.hideNotification();
    this.router.navigate(['/cart']);
  }

  hideNotification(): void {
    this.showNotification = false;
  }

  retryLoading() {
    this.error = null;
    this.isLoading = true;
    this.loadProductDetails();
  }

  private loadProductDetails() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadProduct(id);
    }
  }

  toggleSizeGuide() {
    this.showSizeGuide = !this.showSizeGuide;
    // Prevent scrolling when popup is open
    if (this.showSizeGuide) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }
}
