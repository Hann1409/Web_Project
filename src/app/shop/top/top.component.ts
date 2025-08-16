import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TopService } from '../../service/top.service';
import { Product } from '../../models/product.interface';

@Component({
    selector: 'app-top',
    standalone: false,
    templateUrl: './top.component.html',
    styleUrl: './top.component.css'
})
export class TopComponent implements OnInit {
    products: Product[] = [];
    categories: string[] = ['All', 'Áo 2 dây', 'Áo kiểu', 'Áo khoác', 'Áo thun', 'Áo cardigan'];
    selectedCategory: string = 'All';
    selectedSort: string = 'default';
    filteredProducts: Product[] = [];
    isLoading: boolean = true;
    error: string | null = null;
    hoveredProducts: Set<string> = new Set();

    constructor(
        private router: Router,
        private topService: TopService
    ) { }

    ngOnInit(): void {
        this.loadProducts();
    }

    loadProducts(): void {
        this.isLoading = true;
        this.error = null;
        
        this.topService.getTopProducts().subscribe({
            next: (items) => {
                if (!items || items.length === 0) {
                    this.error = 'Không có sản phẩm nào';
                    this.products = [];
                } else {
                    this.products = items.map(item => ({
                        ...item,
                        id: item.id.trim(),
                        img1: item.img1 || '',
                        img2: item.img2 || ''
                    }));
                    this.filteredProducts = [...this.products];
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

    showSecondImage(product: Product): void {
        if (product.img2) {
            this.hoveredProducts.add(product.id);
        }
    }

    showFirstImage(product: Product): void {
        this.hoveredProducts.delete(product.id);
    }

    getDisplayImage(product: Product): string {
        if (this.hoveredProducts.has(product.id) && product.img2) {
            return product.img2;
        }
        return product.img1 || '';
    }

    handleImageError(event: any): void {
        const img = event.target;
        img.src = 'assets/images/placeholder.jpg'; // Thay thế bằng ảnh placeholder khi có lỗi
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
                    case 'áo 2 dây':
                        return productName.includes('2 dây') || productName.includes('hai dây');
                    case 'áo kiểu':
                        return productName.includes('kiểu') || 
                               (productName.includes('áo') && 
                                !productName.includes('khoác') && 
                                !productName.includes('thun') && 
                                !productName.includes('2 dây') &&
                                !productName.includes('hai dây') &&
                                !productName.includes('cardigan'));
                    case 'áo khoác':
                        return productName.includes('khoác') || productName.includes('blazer');
                    case 'áo thun':
                        return productName.includes('thun');
                    case 'áo cardigan':
                        return productName.includes('cardigan');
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

    navigateToDetail(productId: string): void {
        this.router.navigate(['/detail', productId]);
    }   
}
