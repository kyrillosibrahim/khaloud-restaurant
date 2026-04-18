import { Component, OnInit, OnDestroy } from '@angular/core';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/product.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit, OnDestroy {
  cartItems: CartItem[] = [];
  subtotal = 0;
  vat = 0;
  total = 0;
  cartCount = 0;
  private sub!: Subscription;

  constructor(public cartService: CartService) {}

  ngOnInit(): void {
    this.sub = this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.subtotal = this.cartService.getSubtotal();
      this.vat = this.cartService.getVAT();
      this.total = this.cartService.getTotal();
      this.cartCount = this.cartService.getItemCount();
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  increaseQuantity(productId: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      this.cartService.updateQuantity(productId, item.quantity + 1);
    }
  }

  decreaseQuantity(productId: number): void {
    const item = this.cartItems.find(i => i.product.id === productId);
    if (item) {
      if (item.quantity > 1) {
        this.cartService.updateQuantity(productId, item.quantity - 1);
      } else {
        this.cartService.removeFromCart(productId);
      }
    }
  }

  removeItem(productId: number): void {
    this.cartService.removeFromCart(productId);
  }
}