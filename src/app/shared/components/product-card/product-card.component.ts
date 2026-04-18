import { Component, Input } from '@angular/core';
import { Product } from '../../../core/models/product.model';
import { CartService } from '../../../core/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: false,
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent {
  @Input() product!: Product;
  @Input() showAddButton = true;
  @Input() showDiscount = false;

  constructor(private cartService: CartService) {}

  onAdd(): void {
    this.cartService.addToCart(this.product);
  }
}