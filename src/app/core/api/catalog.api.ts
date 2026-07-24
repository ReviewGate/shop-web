import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';

import { Product } from '../models/product.model';

const PRODUCTS_ENDPOINT = '/api/catalog/products';
const BRANDS_ENDPOINT = '/api/catalog/brands';

// TODO(SHOP-412): pagination — for now we only show the first page
const PAGE_SIZE = 24;

interface ProductDto {
  id: string;
  title: string;
  brand: string;
  price_minor: number;
  old_price_minor: number | null;
  image_url: string;
  is_available: boolean;
}

interface ProductListDto {
  items: ProductDto[];
}

interface BrandListDto {
  brands: string[];
}

@Injectable({ providedIn: 'root' })
export class CatalogApi {
  private readonly http = inject(HttpClient);

  searchProducts(query: string, brand: string | null = null): Observable<readonly Product[]> {
    let params = new HttpParams().set('q', query.trim()).set('limit', PAGE_SIZE);
    if (brand) {
      params = params.set('brand', brand);
    }

    return this.http
      .get<ProductListDto>(PRODUCTS_ENDPOINT, { params })
      .pipe(map((response) => response.items.map(toProduct)));
  }

  fetchBrands(): Observable<readonly string[]> {
    return this.http.get<BrandListDto>(BRANDS_ENDPOINT).pipe(map((response) => response.brands));
  }
}

function toProduct(dto: ProductDto): Product {
  return {
    id: dto.id,
    title: dto.title,
    brand: dto.brand,
    priceMinor: dto.price_minor,
    oldPriceMinor: toOldPrice(dto),
    imageUrl: dto.image_url,
    isAvailable: dto.is_available,
  };
}

// After a promo recalculation the backend sends an old price equal to or below the current one — we hide those.
function toOldPrice(dto: ProductDto): number | null {
  if (dto.old_price_minor === null || dto.old_price_minor <= dto.price_minor) {
    return null;
  }

  return dto.old_price_minor;
}
