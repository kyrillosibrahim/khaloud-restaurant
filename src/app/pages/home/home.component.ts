import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  isLoaded = false;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.productService.loadProducts().subscribe(() => {
      this.isLoaded = true;
    });
  }
}