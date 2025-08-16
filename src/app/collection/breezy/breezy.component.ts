import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { BreezyService } from '../../service/breezy.service';
import { Product } from '../../models/product.interface';

@Component({
  selector: 'app-breezy',
  standalone: false,
  templateUrl: './breezy.component.html',
  styleUrl: './breezy.component.css'
})
export class BreezyComponent implements OnInit {
    products: Product[] = [];
    selectedSort: string = 'default';
    filteredProducts: Product[] = [];
    isLoading: boolean = true;
    error: string | null = null;
    hoveredProducts: Set<string> = new Set();

    constructor(
        private router: Router,
        private breezyService: BreezyService
    ) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.isLoading = true;
        this.error = null;
        console.log('Starting to load products...');
        
        this.breezyService.getBreezyProducts().subscribe({
            next: (items) => {
                console.log('Received products:', items);
                if (!items || items.length === 0) {
                    this.error = 'Không có sản phẩm nào';
                    this.products = [];
                } else {
                    this.products = items.map(item => ({
                        ...item,
                        id: item.id.trim()
                    }));
                    this.filteredProducts = [...this.products];
                }
                this.isLoading = false;
            },
            error: (error) => {
                console.error('Error in component:', error);
                this.error = error.message || 'Không thể tải sản phẩm. Vui lòng thử lại sau.';
                this.isLoading = false;
                this.products = [];
                this.filteredProducts = [];
            }
        });
    }

    filterProducts(category: string): void {
        console.log('Filtering by category:', category);
        if (category === 'All') {
            this.filteredProducts = [...this.products];
        } else {
            this.filteredProducts = this.products.filter(product => {
                const productName = product.name.toLowerCase();
                const searchCategory = category.toLowerCase();
                
                switch (searchCategory) {
                    case 'áo':
                        return productName.includes('áo');
                    case 'đầm':
                        return productName.includes('đầm');
                    case 'chân váy':
                        return productName.includes('chân váy');
                    default:
                        return productName.includes(searchCategory);
                }
            });
        }
        console.log('Filtered products:', this.filteredProducts);
        this.sortProducts();
    }

    sortProducts(): void {
        console.log('Sorting products by:', this.selectedSort);
        switch (this.selectedSort) {
            case 'priceAsc':
                this.filteredProducts.sort((a, b) => 
                    this.parsePrice(a.price) - this.parsePrice(b.price)
                );
                break;
            case 'priceDesc':
                this.filteredProducts.sort((a, b) => 
                    this.parsePrice(b.price) - this.parsePrice(a.price)
                );
                break;
            case 'nameAsc':
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
            case 'nameDesc':
                this.filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
                break;
            default:
                this.filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
                break;
        }
        console.log('Sorted products:', this.filteredProducts);
    }

    parsePrice(price: string): number {
        return parseInt(price.replace(/[^\d]/g, ''));
    }

    formatPrice(price: string): string {
        return price;
    }

    retryLoading(): void {
        console.log('Retrying to load products...');
        this.loadProducts();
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
