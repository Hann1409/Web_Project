import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DressService } from '../../service/dress.service';
import { Product } from '../../models/product.interface';

@Component({
    selector: 'app-dress',
    standalone: false,
    templateUrl: './dress.component.html',
    styleUrl: './dress.component.css'
})
export class DressComponent implements OnInit {
    products: Product[] = [];
    categories: string[] = ['All', 'Đầm maxi', 'Đầm mini', 'Đầm ngắn'];
    selectedCategory: string = 'All';
    selectedSort: string = 'default';
    filteredProducts: Product[] = [];
    isLoading: boolean = true;
    error: string | null = null;
    hoveredProducts: Set<string> = new Set();

    constructor(
        private router: Router,
        private dressService: DressService
    ) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.isLoading = true;
        this.error = null;
        console.log('Starting to load products...');
        
        this.dressService.getDressProducts().subscribe({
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
        this.selectedCategory = category;
        if (category === 'All') {
            this.filteredProducts = [...this.products];
        } else {
            this.filteredProducts = this.products.filter(product => {
                const productName = product.name.toLowerCase();
                const searchCategory = category.toLowerCase();
                
                switch (searchCategory) {
                    case 'đầm maxi':
                        return productName.includes('maxi');
                    case 'đầm mini':
                        return productName.includes('mini');
                    case 'đầm ngắn':
                        return productName.includes('ngắn');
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

