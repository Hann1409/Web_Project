import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../models/product.interface';
import { TopService } from '../service/top.service';
import { BasService } from '../service/bas.service';
import { DressService } from '../service/dress.service';
import { HotService } from '../service/hot.service';
import { SaleService } from '../service/sale.service';

@Component({
  selector: 'app-search',
  standalone: false,
  templateUrl: './search.component.html',
  styleUrls: ['./search.component.css']
})
export class SearchComponent implements OnInit {
  searchQuery: string = '';
  showDropdown: boolean = false;
  products: Product[] = [];
  
  filteredProducts: Product[] = [];
  quickSearchResults: Product[] = [];
  isLoading: boolean = true;
  error: string | null = null;
  hoveredProducts: Set<string> = new Set();

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private topService: TopService,
    private basService: BasService,
    private dressService: DressService,
    private hotService: HotService,
    private saleService: SaleService,
  
  ) {}

  ngOnInit() {
    this.loadProducts();
    this.route.queryParams.subscribe(params => {
      if (params['query']) {
        this.searchQuery = decodeURIComponent(params['query']);
        this.performSearch();
      }
    });
  }

  loadProducts() {
    this.isLoading = true;
    this.topService.getTopProducts().subscribe({
      next: (data: any) => {
        this.products = data;
        this.filteredProducts = data;
        console.log('Products loaded:', this.products);
        this.isLoading = false;
      },
      error: (error) => {
        this.error = error.message || 'Không thể tải sản phẩm.';
        this.isLoading = false;
      }
    });
    this.basService.getBasProducts().subscribe({
      next: (data: any) => {
        this.products = data;
        this.filteredProducts = data;
        console.log('Products loaded:', this.products);
      }
    });
    this.dressService.getDressProducts().subscribe({
      next: (data: any) => {
        this.products = data;
        this.filteredProducts = data;
        console.log('Products loaded:', this.products);
      }
    });
  }

  onSearchInput() {
    const keyword = this.searchQuery.toLowerCase().trim();
    if (keyword === '') {
      this.showDropdown = false;
      this.quickSearchResults = [];
      this.performSearch();
      return;
    }
    this.quickSearchResults = this.products.filter(product => 
      product.name.toLowerCase().includes(keyword)
    );
    this.showDropdown = true;
    this.performSearch();
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { query: keyword },
      queryParamsHandling: 'merge'
    });
  }

  performSearch() {
    const keyword = this.searchQuery.toLowerCase().trim();
    this.filteredProducts = this.products.filter(product => 
      product.name.toLowerCase().includes(keyword)
    );
    
    // Update URL without reloading page
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { query: keyword },
      queryParamsHandling: 'merge'
    });
  }

  onSearch() {
    if (this.searchQuery) {
      this.topService.searchProducts(this.searchQuery).subscribe((results: Product[]) => {
        this.products = results;
        this.performSearch();
        console.log('Search results:', results);
      }, error => {
        console.error('Error fetching products:', error);
      });
    }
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

  navigateToDetail(productId: string): void {
    this.router.navigate(['/detail', productId]);
  }
}
