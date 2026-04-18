import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../../core/services/cart.service';
import { ProductService } from '../../../core/services/product.service';
import { Product } from '../../../core/models/product.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  cartCount = 0;
  cartTotal = 0;
  isMenuOpen = false;
  showSearch = false;
  searchQuery = '';
  searchResults: Product[] = [];
  private subs: Subscription[] = [];

  categories = [
    { label: 'عروض خلود', fragment: 'offers' },
    { label: 'عروض جاهز للشوي', fragment: 'bestsellers' },
    { label: 'فطائر', fragment: 'trays' },
    { label: 'السندوتشات', fragment: 'sandwiches' },
    { label: 'جزاره خلود', fragment: 'grilled' },
    { label: 'صوانى وسرافيس خلود', fragment: 'trays' },
    { label: 'مشويات اللحوم', fragment: 'grilled' },
    { label: 'المزيد', fragment: '' }
  ];

  constructor(
    private cartService: CartService,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.cartService.cartCount$.subscribe(c => this.cartCount = c),
      this.cartService.cartTotal$.subscribe(t => this.cartTotal = t)
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  toggleSearch(): void {
    this.showSearch = !this.showSearch;
    if (!this.showSearch) {
      this.searchQuery = '';
      this.searchResults = [];
    }
  }

  onSearch(): void {
    if (this.searchQuery.trim().length < 2) {
      this.searchResults = [];
      return;
    }
    const q = this.searchQuery.trim().toLowerCase();
    this.searchResults = this.productService.getAllProducts()
      .filter(p => p.name.includes(q) || p.description.includes(q))
      .slice(0, 8);
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.searchResults = [];
    this.searchQuery = '';
    this.showSearch = false;
  }

  goToProduct(product: Product): void {
    this.router.navigate(['/category', product.category]);
    this.searchResults = [];
    this.searchQuery = '';
    this.showSearch = false;
  }
}