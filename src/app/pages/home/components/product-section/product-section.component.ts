import { Component, Input, OnInit } from '@angular/core';
import { Product, Category } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  selector: 'app-product-section',
  standalone: false,
  templateUrl: './product-section.component.html',
  styleUrls: ['./product-section.component.scss']
})
export class ProductSectionComponent implements OnInit {
  @Input() title = '';
  @Input() categoryKey: Category = 'offers';
  @Input() showAddButton = true;
  @Input() showDiscount = false;
  @Input() limit = 5;

  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getByCategory(this.categoryKey);
  }
}