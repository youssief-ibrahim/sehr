import { Component, input } from '@angular/core';

interface Glass {
  readonly hi: string;
  readonly mid: string;
  readonly lo: string;
}

const GLASS: Readonly<Record<string, Glass>> = {
  amber: { hi: '#E0B173', mid: '#B87C34', lo: '#7A4A16' },
  smoke: { hi: '#6E6862', mid: '#38332D', lo: '#191512' },
  rose: { hi: '#E0B2AC', mid: '#B87B79', lo: '#7C4A4C' },
  olive: { hi: '#9BA083', mid: '#666D54', lo: '#3A4032' },
  clear: { hi: '#E8DCBE', mid: '#C9B896', lo: '#98845F' },
  bone: { hi: '#F2EADA', mid: '#DCCFB8', lo: '#B3A488' },
  wine: { hi: '#8C4657', mid: '#5F2838', lo: '#371520' },
};

/** The 2 ml vial from the Discovery Set. */
@Component({
  selector: 'app-vial',
  templateUrl: './vial.html',
  styleUrl: './vial.css',
})
export class Vial {
  private static seq = 0;

  readonly glass = input('amber');
  readonly no = input('07');

  protected readonly uid = `vl${++Vial.seq}`;

  protected get g(): Glass {
    return GLASS[this.glass()] ?? GLASS['amber'];
  }
}
