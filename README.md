# Khaloud Restaurant

A restaurant ordering website with a menu, category pages, a persistent cart, and checkout, built from a static JSON menu.

![Angular](https://img.shields.io/badge/Angular-19.2-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Swiper](https://img.shields.io/badge/Swiper-12-6332F6?style=flat-square&logo=swiper&logoColor=white)
![SweetAlert2](https://img.shields.io/badge/SweetAlert2-11-F27474?style=flat-square)
![RxJS](https://img.shields.io/badge/RxJS-7.8-B7178C?style=flat-square&logo=reactivex&logoColor=white)

## Features

- Home page with a hero swiper, offers, and best-seller sections
- Category pages (`/category/:categoryKey`) driven by `src/assets/data/products.json`
- Product cards with prices, old prices, and discount percentages
- Shopping cart with quantity updates, totals, and a mobile cart bar; the cart persists in `localStorage`
- Checkout page
- Arabic menu content

## Tech Stack

- Angular 19 (NgModule-based)
- TypeScript 5.7, RxJS 7.8
- Bootstrap 5.3, Swiper 12, SweetAlert2

## Getting Started

```bash
npm install
ng serve
```

Open `http://localhost:4200`.

## Project Structure

```text
src/app/
  core/       models and services (cart, products)
  pages/      home, category, cart, checkout
  shared/     header, footer, product card, mobile cart bar, ...
src/assets/data/products.json   menu data
```

## Author

**Kyrillos Ibrahim** - Front-End Developer (Angular)

- GitHub: [@kyrillosibrahim](https://github.com/kyrillosibrahim)
- LinkedIn: [Kyrillos Ibrahim](https://www.linkedin.com/in/kyrillos-ibrahim-259217255/)
