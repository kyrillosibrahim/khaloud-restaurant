import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { CartItem, Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private readonly STORAGE_KEY = 'eldahan_cart';
  private cartItems = new BehaviorSubject<CartItem[]>(this.loadFromStorage());

  cart$ = this.cartItems.asObservable();

  cartCount$ = this.cart$.pipe(
    map(items => items.reduce((sum, item) => sum + item.quantity, 0))
  );

  cartTotal$ = this.cart$.pipe(
    map(items => items.reduce((sum, item) => sum + (item.product.price * item.quantity), 0))
  );

  addToCart(product: Product): void {
    const items = [...this.cartItems.value];
    const existing = items.find(item => item.product.id === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      items.push({ product, quantity: 1 });
    }
    this.cartItems.next(items);
    this.persist();
  }

  removeFromCart(productId: number): void {
    const items = this.cartItems.value.filter(item => item.product.id !== productId);
    this.cartItems.next(items);
    this.persist();
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    const items = [...this.cartItems.value];
    const item = items.find(i => i.product.id === productId);
    if (item) {
      item.quantity = quantity;
      this.cartItems.next(items);
      this.persist();
    }
  }

  clearCart(): void {
    this.cartItems.next([]);
    this.persist();
  }

  getSubtotal(): number {
    return this.cartItems.value.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  }

  getVAT(): number {
    return Math.round(this.getSubtotal() * 0.14);
  }

  getTotal(): number {
    return this.getSubtotal() + this.getVAT();
  }

  getItemCount(): number {
    return this.cartItems.value.reduce((sum, item) => sum + item.quantity, 0);
  }

  private persist(): void {
    localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.cartItems.value));
  }

  private loadFromStorage(): CartItem[] {
    try {
      const data = localStorage.getItem(this.STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }
}