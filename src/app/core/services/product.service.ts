import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap, of } from 'rxjs';
import { Product, Category } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private products: Product[] = [];

  constructor(private http: HttpClient) {}

  loadProducts(): Observable<Product[]> {
    if (this.products.length > 0) {
      return of(this.products);
    }
    return this.http.get<Product[]>('assets/data/products.json').pipe(
      tap(data => this.products = data)
    );
  }

  getByCategory(category: Category): Product[] {
    return this.products.filter(p => p.category === category);
  }

  getById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  getAllProducts(): Product[] {
    return [...this.products];
  }
}