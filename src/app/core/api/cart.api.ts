import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Cart, CartItem } from '../models/cart.model';

const CART_ENDPOINT = '/api/cart';
const CART_ITEMS_ENDPOINT = `${CART_ENDPOINT}/items`;

interface CartItemDto {
  product_id: string;
  title: string;
  price_minor: number;
  quantity: number;
  image_url: string;
}

interface CartDto {
  items: CartItemDto[];
}

/** Every operation returns the whole cart — we do not patch state together on the client. */
@Injectable({ providedIn: 'root' })
export class CartApi {
  private readonly http = inject(HttpClient);

  fetchCart(): Observable<Cart> {
    return this.http.get<CartDto>(CART_ENDPOINT).pipe(map(toCart));
  }

  addItem(productId: string, quantity: number): Observable<Cart> {
    return this.http
      .post<CartDto>(CART_ITEMS_ENDPOINT, { product_id: productId, quantity })
      .pipe(map(toCart));
  }

  updateQuantity(productId: string, quantity: number): Observable<Cart> {
    return this.http
      .patch<CartDto>(`${CART_ITEMS_ENDPOINT}/${productId}`, { quantity })
      .pipe(map(toCart));
  }

  removeItem(productId: string): Observable<Cart> {
    return this.http.delete<CartDto>(`${CART_ITEMS_ENDPOINT}/${productId}`).pipe(map(toCart));
  }
}

function toCart(dto: CartDto): Cart {
  return { items: dto.items.map(toCartItem) };
}

function toCartItem(dto: CartItemDto): CartItem {
  return {
    productId: dto.product_id,
    title: dto.title,
    priceMinor: dto.price_minor,
    quantity: dto.quantity,
    imageUrl: dto.image_url,
  };
}
