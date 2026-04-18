import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { SectionHeaderComponent } from './components/section-header/section-header.component';
import { MobileCartBarComponent } from './components/mobile-cart-bar/mobile-cart-bar.component';

@NgModule({
  declarations: [
    HeaderComponent,
    FooterComponent,
    ProductCardComponent,
    SectionHeaderComponent,
    MobileCartBarComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    FormsModule
  ],
  exports: [
    HeaderComponent,
    FooterComponent,
    ProductCardComponent,
    SectionHeaderComponent,
    MobileCartBarComponent,
    CommonModule
  ]
})
export class SharedModule {}