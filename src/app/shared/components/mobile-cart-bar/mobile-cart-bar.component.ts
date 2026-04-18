import { Component, OnInit, OnDestroy } from '@angular/core';
import { CartService } from '../../../core/services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-mobile-cart-bar',
  standalone: false,
  templateUrl: './mobile-cart-bar.component.html',
  styleUrls: ['./mobile-cart-bar.component.scss']
})
export class MobileCartBarComponent implements OnInit, OnDestroy {
  cartCount = 0;
  cartTotal = 0;
  private subs: Subscription[] = [];

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.subs.push(
      this.cartService.cartCount$.subscribe(c => this.cartCount = c),
      this.cartService.cartTotal$.subscribe(t => this.cartTotal = t)
    );
  }

  ngOnDestroy(): void {
    this.subs.forEach(s => s.unsubscribe());
  }
}