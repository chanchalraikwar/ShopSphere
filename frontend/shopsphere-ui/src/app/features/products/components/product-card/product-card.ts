
import { Component, Input, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Product } from '../../../../core/models/product.model';
import { CartService } from '../../../cart/services/cart.service';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss'
})
export class ProductCard {

  @Input({ required: true }) product!: Product;

  private readonly cartService = inject(CartService);

  readonly fallbackImage =
    'https://placehold.co/500x500/png?text=ShopSphere';

  addToCart(): void {
    if (!this.product.isActive || this.product.stockQuantity <= 0) {
      return;
    }

    this.cartService.addToCart(this.product);

    alert(`${this.product.name} added to cart!`);
  }

  onImageError(event: Event): void {
    const image = event.target as HTMLImageElement;

    if (!image.src.includes('placehold.co')) {
      image.src = this.fallbackImage;
      console.log(image.src);
    }
  }
}
