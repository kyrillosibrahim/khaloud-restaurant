import { Component } from '@angular/core';

@Component({
  selector: 'app-hero-swiper',
  standalone: false,
  templateUrl: './hero-swiper.component.html',
  styleUrls: ['./hero-swiper.component.scss']
})
export class HeroSwiperComponent {
  slides = [
    { image: 'assets/images/offer/kofta-shaariya-molokhia-salad.jpg', alt: 'عروض خلود' },
    { image: 'assets/images/offer/shish-tawook-rice-salad.jpg', alt: 'عروض مميزة' },
    { image: 'assets/images/offer/hawawshi-meal.jpg', alt: 'وجبة حواوشي' },
    { image: 'assets/images/offer/kofta-yellow-rice-salad.jpg', alt: 'كفتة لحم' },
    { image: 'assets/images/offer/fillet-basmati-rice-salad.jpg', alt: 'فيليه مشوي' }
  ];
}