import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TopService } from '../service/top.service';
import { BasService } from '../service/bas.service';
import { DressService } from '../service/dress.service';
import { Product } from '../models/product.interface';

@Component({
    selector: 'app-shop',
    standalone: false,
    templateUrl: './shop.component.html',
    styleUrls: ['./shop.component.css']
})
export class ShopComponent implements OnInit {
    products: Product[] = [];
    categories: string[] = ['All', 'Áo 2 dây', 'Áo kiểu', 'Áo khoác', 'Áo thun', 'Áo cardigan', 'Chân váy', 'Quần', 'Quần váy', 'Đầm dự tiệc', 'Đầm công sở', 'Đầm maxi'];
    selectedCategory: string = 'All';
    selectedSort: string = 'default';
    filteredProducts: Product[] = [];
    isLoading: boolean = true;
    error: string | null = null;
    hoveredProducts: Set<string> = new Set();

    constructor(
        private router: Router,
        private topService: TopService,
        private basService: BasService,
        private dressService: DressService
    ) { }

    ngOnInit(): void {
        this.loadAllProducts();
    }

    loadAllProducts(): void {
        this.isLoading = true;
        this.error = null;
        
        // Load products from all three services
        const topProducts$ = this.topService.getTopProducts();
        const basProducts$ = this.basService.getBasProducts();
        const dressProducts$ = this.dressService.getDressProducts();

        // Combine all products
        Promise.all([
            topProducts$.toPromise(),
            basProducts$.toPromise(),
            dressProducts$.toPromise()
        ]).then(([topProducts, basProducts, dressProducts]) => {
            this.products = [
                ...(topProducts || []),
                ...(basProducts || []),
                ...(dressProducts || [])
            ].map(item => ({
                ...item,
                id: item.id.trim()
            }));

            if (this.products.length === 0) {
                this.error = 'Không có sản phẩm nào';
            } else {
                this.filteredProducts = [...this.products];
            }
            this.isLoading = false;
        }).catch(error => {
            this.error = error.message || 'Không thể tải sản phẩm. Vui lòng thử lại sau.';
            this.isLoading = false;
            this.products = [];
            this.filteredProducts = [];
        });
    }

    filterProducts(category: string): void {
        this.selectedCategory = category;
        if (category === 'All') {
            this.filteredProducts = [...this.products];
        } else {
            this.filteredProducts = this.products.filter(product => {
                const productName = product.name.toLowerCase();
                const searchCategory = category.toLowerCase();
                
                switch (searchCategory) {
                    case 'áo 2 dây':
                    case 'áo kiểu':
                    case 'áo khoác':
                    case 'áo thun':
                    case 'áo cardigan':
                        return productName.includes(searchCategory);
                    case 'chân váy':
                        return productName.includes('chân váy');
                    case 'quần':
                        return productName.includes('quần') && !productName.includes('quần váy');
                    case 'quần váy':
                        return productName.includes('quần váy');
                    case 'đầm dự tiệc':
                        return productName.includes('dự tiệc');
                    case 'đầm công sở':
                        return productName.includes('công sở');
                    case 'đầm maxi':
                        return productName.includes('maxi');
                    default:
                        return productName.includes(searchCategory);
                }
            });
        }
        this.sortProducts();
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
        this.loadAllProducts();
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
