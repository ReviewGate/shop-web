import { AsyncPipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject, output, signal } from '@angular/core';

import { CatalogFacade } from './catalog.facade';

@Component({
  selector: 'shop-catalog-filter',
  imports: [AsyncPipe],
  templateUrl: './catalog-filter.component.html',
  styleUrl: './catalog-filter.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogFilterComponent {
  private readonly facade = inject(CatalogFacade);

  readonly brandSelected = output<string | null>();

  protected readonly brands$ = this.facade.brands$;
  protected readonly activeBrand = signal<string | null>(null);

  protected onSelect(brand: string | null): void {
    const next = this.activeBrand() === brand ? null : brand;

    this.activeBrand.set(next);
    this.brandSelected.emit(next);
  }
}
