import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, Category } from '../../core/models/product.model';
import { ProductService } from '../../core/services/product.service';

@Component({
  selector: 'app-category',
  standalone: false,
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.scss']
})
export class CategoryComponent implements OnInit {
  products: Product[] = [];
  categoryTitle = '';
  categoryKey = '';

  private categoryTitles: Record<string, string> = {
    offers: 'عروض خلود',
    bestsellers: 'الأكثر طلبا من خلود',
    trays: 'صوانى وسرافيس خلود',
    grilled: 'مشويات اللحوم',
    sandwiches: 'سندوتشات خلود'
  };

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.categoryKey = params['categoryKey'];
      this.categoryTitle = this.categoryTitles[this.categoryKey] || '';
      this.productService.loadProducts().subscribe(() => {
        this.products = this.productService.getByCategory(this.categoryKey as Category);
      });
    });
  }
}