import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { HotService } from '../service/hot.service';
import { SellerService } from '../service/seller.service';
import { CollectionService } from '../service/collection.service';
import { Product, Collection } from '../models/product.interface';

@Component({
  selector: 'app-homepage',
  standalone: false,
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css'
})
export class HomepageComponent implements OnInit, OnDestroy {
  bannerImages: string[] = [
    'assets/images/banner1.jpg',
    'assets/images/banner2.png',
    'assets/images/banner3.png'
  ];

  // Best Sellers properties
  products: Product[] = [];
  filteredProducts: Product[] = [];
  isLoading: boolean = true;
  error: string | null = null;

  // Hot items properties
  hotItems: Product[] = [];
  filteredHotItems: Product[] = [];
  isHotLoading: boolean = true;
  hotError: string | null = null;
  
  collections: Collection[] = [];
  hoveredProducts: Set<string> = new Set();
  
  currentSlide: number = 0;
  private slideInterval: any;
  currentCollection: string = '';
  currentBannerIndex: number = 0;
  private bannerInterval: any;

  constructor(
    private router: Router,
    private hotService: HotService,
    private sellerService: SellerService,
    private collectionService: CollectionService
  ) {}

  ngOnInit() {
    this.startSlideshow();
    this.startCollectionBanners();
    this.loadData();
  }

  loadData() {
    // Load seller products
    this.isLoading = true;
    this.error = null;
    this.sellerService.getSellerProducts().subscribe({
      next: (data) => {
        this.products = data.map(item => ({
          ...item,
          id: item.id.trim()
        }));
        if (this.products.length === 0) {
          this.error = 'Không có sản phẩm nào';
        } else {
          // Limit to 8 products initially
          this.filteredProducts = this.products.slice(0, 8);
        }
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message || 'Không thể tải sản phẩm. Vui lòng thử lại sau.';
        this.isLoading = false;
        this.products = [];
        this.filteredProducts = [];
      }
    });

    // Load hot items
    this.isHotLoading = true;
    this.hotError = null;
    this.hotService.getHotProducts().subscribe({
      next: (data) => {
        this.hotItems = data.map(item => ({
          ...item,
          id: item.id.trim()
        }));
        // Limit to 8 hot items initially
        this.filteredHotItems = this.hotItems.slice(0, 8);
        this.isHotLoading = false;
      },
      error: (error) => {
        this.hotError = error.message || 'Không thể tải sản phẩm. Vui lòng thử lại sau.';
        this.isHotLoading = false;
        this.hotItems = [];
        this.filteredHotItems = [];
      }
    });

    // Load collections
    this.collectionService.getCollections().subscribe({
      next: (data) => {
        // Limit to only 2 collections
        this.collections = data.slice(0, 2);
      },
      error: (error) => {
        console.error('Error loading collections:', error);
      }
    });
  }

  retryLoading(): void {
    this.loadData();
  }

  retryHotLoading(): void {
    this.loadData();
  }

  showSecondImage(product: Product): void {
    this.hoveredProducts.add(product.id);
  }

  showFirstImage(product: Product): void {
    this.hoveredProducts.delete(product.id);
  }

  getDisplayImage(product: Product): string {
    return this.hoveredProducts.has(product.id) 
      ? (product.img2 || product.img1 || '') 
      : (product.img1 || '');
  }

  ngOnDestroy() {
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    if (this.bannerInterval) {
      clearInterval(this.bannerInterval);
    }
  }

  startSlideshow() {
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 5000);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.bannerImages.length;
  }

  prevSlide() {
    this.currentSlide = (this.currentSlide - 1 + this.bannerImages.length) % this.bannerImages.length;
  }

  goToSlide(index: number) {
    this.currentSlide = index;
  }

  viewMore() {
    this.router.navigate(['/seller']);
  }

  viewMoreHot() {
    this.router.navigate(['/hotitem']);
  }

  viewMoreCollections() {
    this.router.navigate(['/collections']);
  }

  startCollectionBanners() {
    this.bannerInterval = setInterval(() => {
      this.currentBannerIndex = (this.currentBannerIndex + 1) % 3;
    }, 3000);
  }

  setCurrentCollection(collectionId: string) {
    this.currentCollection = collectionId;
  }

  navigateToDetail(productId: string): void {
    this.router.navigate(['/detail', productId]);
  }
}
