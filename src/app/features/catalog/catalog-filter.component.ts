import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';
import { Observable } from 'rxjs';

import { CatalogApi } from '../../core/api/catalog.api';

@Component({
  selector: 'shop-catalog-filter',
  imports: [AsyncPipe],
  templateUrl: './catalog-filter.component.html',
  styleUrl: './catalog-filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogFilterComponent {
  // The brand list is static, so we did not add a dedicated facade method for it.
  private readonly api = inject(CatalogApi);

  readonly brandSelected = output<string | null>();

  protected readonly brands$: Observable<readonly string[]> = this.api.fetchBrands();
  protected readonly activeBrand = signal<string | null>(null);

  protected onSelect(brand: string | null): void {
    const next = this.activeBrand() === brand ? null : brand;

    this.activeBrand.set(next);
    this.brandSelected.emit(next);
  }
}
