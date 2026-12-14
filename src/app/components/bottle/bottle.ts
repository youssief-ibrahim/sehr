import { Component, computed, input } from '@angular/core';
import { BottleShape, CapColour, GlassColour, LabelStyle } from '../../core/interfaces/iproduct';

interface Glass {
  readonly hi: string;
  readonly mid: string;
  readonly lo: string;
  readonly edge: string;
}

interface Cap {
  readonly hi: string;
  readonly mid: string;
  readonly lo: string;
}

interface Shape {
  readonly body: string;
  readonly cap: readonly [number, number, number, number];
  readonly collar: readonly [number, number, number, number];
  readonly neck: readonly [number, number, number, number];
  readonly lab: readonly [number, number, number, number];
  readonly shadow: readonly [number, number, number, number];
}

const GLASS: Readonly<Record<GlassColour, Glass>> = {
  amber: { hi: '#E0B173', mid: '#B87C34', lo: '#7A4A16', edge: '#5E360D' },
  smoke: { hi: '#6E6862', mid: '#38332D', lo: '#191512', edge: '#0E0B09' },
  rose: { hi: '#E0B2AC', mid: '#B87B79', lo: '#7C4A4C', edge: '#5C3336' },
  olive: { hi: '#9BA083', mid: '#666D54', lo: '#3A4032', edge: '#282D22' },
  clear: { hi: '#E8DCBE', mid: '#C9B896', lo: '#98845F', edge: '#7C6A49' },
  bone: { hi: '#F2EADA', mid: '#DCCFB8', lo: '#B3A488', edge: '#94856A' },
  wine: { hi: '#8C4657', mid: '#5F2838', lo: '#371520', edge: '#250D15' },
};

const CAPS: Readonly<Record<CapColour, Cap>> = {
  brass: { hi: '#D3BB90', mid: '#B08F5C', lo: '#7E6136' },
  ink: { hi: '#4A443C', mid: '#2B2620', lo: '#151210' },
  cream: { hi: '#F5EEDF', mid: '#E2D6BF', lo: '#C3B295' },
};

const SHAPES: Readonly<Record<BottleShape, Shape>> = {
  classic: {
    body: 'M84 178 C84 160 96 150 116 150 L184 150 C204 150 216 160 216 178 L216 362 C216 386 202 398 182 398 L118 398 C98 398 84 386 84 362 Z',
    cap: [131, 74, 38, 44],
    collar: [128, 118, 44, 10],
    neck: [139, 128, 22, 30],
    lab: [107, 240, 86, 96],
    shadow: [150, 404, 92, 15],
  },
  tall: {
    body: 'M98 168 C98 152 108 142 126 142 L174 142 C192 142 202 152 202 168 L202 368 C202 390 190 400 172 400 L128 400 C110 400 98 390 98 368 Z',
    cap: [136, 66, 28, 42],
    collar: [133, 108, 34, 9],
    neck: [142, 117, 16, 30],
    lab: [112, 236, 76, 90],
    shadow: [150, 406, 82, 14],
  },
  cube: {
    body: 'M74 190 C74 176 88 168 108 168 L192 168 C212 168 226 176 226 190 L226 350 C226 378 210 390 188 390 L112 390 C90 390 74 378 74 350 Z',
    cap: [127, 76, 46, 42],
    collar: [124, 118, 52, 10],
    neck: [136, 128, 28, 46],
    lab: [98, 244, 104, 92],
    shadow: [150, 396, 100, 16],
  },
};

/**
 * The flacon, drawn as SVG so nothing depends on photography.
 * Three silhouettes x seven glass colourways.
 */
@Component({
  selector: 'app-bottle',
  templateUrl: './bottle.html',
  styleUrl: './bottle.css',
})
export class Bottle {
  private static seq = 0;

  readonly glass = input<GlassColour>('amber');
  readonly cap = input<CapColour>('brass');
  readonly shape = input<BottleShape>('classic');
  readonly no = input('07');
  readonly label = input<LabelStyle>('cream');
  readonly liquid = input(false);

  /** Unique gradient id so many bottles can share a page. */
  protected readonly uid = `btl${++Bottle.seq}`;

  protected readonly g = computed(() => GLASS[this.glass()]);
  protected readonly c = computed(() => CAPS[this.cap()]);
  protected readonly s = computed(() => SHAPES[this.shape()]);

  protected readonly ink = computed(() => this.label() === 'ink');
  protected readonly labelFill = computed(() => (this.ink() ? '#221E19' : '#F1E9D9'));
  protected readonly labelInk = computed(() => (this.ink() ? '#EFE7D8' : '#2A241D'));

  protected readonly labMid = computed(() => {
    const [, , w] = this.s().lab;
    const [x] = this.s().lab;
    return x + w / 2;
  });
  protected readonly brandSize = computed(() => {
    const [, , w] = this.s().lab;
    return Math.round(w * 0.175);
  });
  protected readonly brandTracking = computed(() => (this.brandSize() * 0.29).toFixed(1));
  protected readonly smallSize = computed(() => Math.max(4.6, this.brandSize() * 0.4).toFixed(1));
  protected readonly tinySize = computed(() => Math.max(3.8, this.brandSize() * 0.31).toFixed(1));

  protected readonly capMidLine = computed(() => {
    const [, y, , h] = this.s().cap;
    return y + Math.round(h * 0.4);
  });

  protected readonly labelY = computed(() => this.s().lab[1]);
  protected readonly labelH = computed(() => this.s().lab[3]);
  protected readonly labelX = computed(() => this.s().lab[0]);
  protected readonly labelW = computed(() => this.s().lab[2]);

  /** Label text baselines, as fractions of the label block. */
  protected readonly brandY = computed(() => this.labelY() + Math.round(this.labelH() * 0.33));
  protected readonly ruleY = computed(() => this.labelY() + Math.round(this.labelH() * 0.42));
  protected readonly noY = computed(() => this.labelY() + Math.round(this.labelH() * 0.62));
  protected readonly kindY = computed(() => this.labelY() + Math.round(this.labelH() * 0.79));
  protected readonly mlY = computed(() => this.labelY() + Math.round(this.labelH() * 0.9));

  /** The highlight down the neck of the flacon. */
  protected readonly neckHighlightW = computed(() => Math.max(4, Math.round(this.s().neck[2] * 0.3)));

  protected readonly liquidY = computed(() => this.labelY() + 28);
}
