import { Component, OnInit } from '@angular/core';
import { Product } from '../../../../core/models/product.model';
import { ProductService } from '../../../../core/services/product.service';

@Component({
  selector: 'app-bestseller-section',
  standalone: false,
  templateUrl: './bestseller-section.component.html',
  styleUrls: ['./bestseller-section.component.scss']
})
export class BestsellerSectionComponent implements OnInit {
  products: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.products = this.productService.getByCategory('bestsellers');
  }
}