import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../core/services/cart.service';
import { CartItem } from '../../core/models/product.model';
import { Subscription } from 'rxjs';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent implements OnInit, OnDestroy {
  deliveryForm!: FormGroup;
  cartItems: CartItem[] = [];
  total = 0;
  private sub!: Subscription;

  constructor(
    private fb: FormBuilder,
    private cartService: CartService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.deliveryForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      address: ['', [Validators.required, Validators.minLength(10)]],
      phone: ['', [Validators.required, Validators.pattern(/^01[0-9]{9}$/)]]
    });

    this.sub = this.cartService.cart$.subscribe(items => {
      this.cartItems = items;
      this.total = this.cartService.getTotal();
    });

    if (this.cartItems.length === 0) {
      this.router.navigate(['/home']);
    }
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onSubmit(): void {
    if (this.deliveryForm.invalid) {
      this.deliveryForm.markAllAsTouched();
      return;
    }

    Swal.fire({
      icon: 'success',
      title: 'تم تأكيد طلبك بنجاح!',
      text: 'شكراً لك. سيتم التواصل معك قريباً.',
      confirmButtonText: 'حسناً',
      confirmButtonColor: '#d4982a'
    }).then(() => {
      this.cartService.clearCart();
      this.router.navigate(['/home']);
    });
  }
}