import { Component, computed, input, output } from '@angular/core';
import {
  Availability,
  IFacets,
  IFilterState,
} from '../../core/interfaces/ifilter';
import { Concentration, Family, formatEgp } from '../../core/interfaces/iproduct';
import { Icon } from '../icon/icon';

/** The filter rail on the collection page. It owns no state: it reports patches. */
@Component({
  selector: 'app-filter-rail',
  imports: [Icon],
  templateUrl: './filter-rail.html',
  styleUrl: './filter-rail.css',
})
export class FilterRail {
  readonly state = input.required<IFilterState>();
  readonly facets = input.required<IFacets>();
  readonly bounds = input.required<{ min: number; max: number }>();

  readonly patch = output<Partial<IFilterState>>();

  protected readonly span = computed(() => {
    const { min, max } = this.bounds();
    return Math.max(1, max - min);
  });

  protected readonly fillLeft = computed(
    () => ((this.state().minPrice - this.bounds().min) / this.span()) * 100,
  );

  protected readonly fillRight = computed(
    () => ((this.bounds().max - this.state().maxPrice) / this.span()) * 100,
  );

  protected readonly minLabel = computed(() => formatEgp(this.state().minPrice));
  protected readonly maxLabel = computed(() => formatEgp(this.state().maxPrice));

  protected hasFamily(family: Family): boolean {
    return this.state().families.includes(family);
  }

  protected hasConcentration(concentration: Concentration): boolean {
    return this.state().concentrations.includes(concentration);
  }

  protected hasSize(ml: number): boolean {
    return this.state().sizes.includes(ml);
  }

  protected toggleFamily(family: Family): void {
    const families = this.hasFamily(family)
      ? this.state().families.filter((item) => item !== family)
      : [...this.state().families, family];
    this.patch.emit({ families });
  }

  protected toggleConcentration(concentration: Concentration): void {
    const concentrations = this.hasConcentration(concentration)
      ? this.state().concentrations.filter((item) => item !== concentration)
      : [...this.state().concentrations, concentration];
    this.patch.emit({ concentrations });
  }

  protected toggleSize(ml: number): void {
    const sizes = this.hasSize(ml)
      ? this.state().sizes.filter((item) => item !== ml)
      : [...this.state().sizes, ml];
    this.patch.emit({ sizes });
  }

  protected setAvailability(availability: Availability): void {
    this.patch.emit({
      availability: this.state().availability === availability ? 'all' : availability,
    });
  }

  protected onMinPrice(value: string): void {
    const next = Math.min(Number(value), this.state().maxPrice);
    this.patch.emit({ minPrice: next });
  }

  protected onMaxPrice(value: string): void {
    const next = Math.max(Number(value), this.state().minPrice);
    this.patch.emit({ maxPrice: next });
  }
}
