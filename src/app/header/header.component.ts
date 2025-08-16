import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../service/cart.service';
import { RegisterService } from '../service/register.service';
import { User } from '../models/product.interface';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  searchInput: string = '';
  cartCount: number = 0;
  showDropdown: boolean = false;
  user: any = null;

  constructor(private router: Router,
     private cartService: CartService,
    private registerService: RegisterService
  ) {}

  ngOnInit(): void {
    this.cartService.cartItems$.subscribe(items => {
      this.cartCount = this.cartService.getCartCount();
    });

    this.loadUserData();
  }

  loadUserData() {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    } else {
      this.user = null;
    }
  }

  activateSearch() {
    const searchText = document.getElementById('searchText');
    const searchInput = document.getElementById('searchInput');
    if (searchText && searchInput) {
      searchText.style.display = 'none';
      searchInput.style.display = 'inline-block';
      searchInput.classList.remove('hidden');
      (searchInput as HTMLElement).focus();
    }
  }

  deactivateSearch() {
    const searchText = document.getElementById('searchText');
    const searchInput = document.getElementById('searchInput');
    if (this.searchInput === '' && searchText && searchInput) {
      searchInput.style.display = 'none';
      searchInput.classList.add('hidden');
      searchText.style.display = 'inline';
    }
  }

  onSearchEnter(event: KeyboardEvent) {
    if (event.key === 'Enter' && this.searchInput.trim()) {
      this.router.navigate(['/search'], {
        queryParams: { query: this.searchInput.trim() }
      });
      this.deactivateSearch();
      this.searchInput = '';
    }
  }

  logout() {
    this.user.removeItem('user');
    this.user = null;
    this.router.navigate(['/homepage']);
  }
}
