import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SaleService } from '../service/sale.service';
import { Product } from '../models/product.interface';

@Component({
  selector: 'app-sale',
  standalone: false,
  templateUrl: './sale.component.html',
  styleUrl: './sale.component.css'
})
export class SaleComponent implements OnInit {
    products: Product[] = [];
    selectedSort: string = 'default';
    filteredProducts: Product[] = [];
    isLoading: boolean = true;
    error: string | null = null;
    hoveredProducts: Set<string> = new Set();

    constructor(
        private router: Router,
        private saleService: SaleService
    ) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.isLoading = true;
        this.error = null;
        
        this.saleService.getSaleProducts().subscribe({
            next: (data) => {
                this.products = data.map(item => ({
                    ...item,
                    id: item.id.trim()
                }));
                
                if (this.products.length === 0) {
                    this.error = 'Không có sản phẩm nào';
                } else {
                    this.filteredProducts = [...this.products];
                    this.sortProducts(); // Apply default sorting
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
    }

    sortProducts(): void {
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
    }

    parsePrice(price: string): number {
        return parseInt(price.replace(/[^\d]/g, ''));
    }

    retryLoading(): void {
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