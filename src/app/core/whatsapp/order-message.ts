import { IBagLineView } from '../interfaces/ibag';
import { formatEgp } from '../interfaces/iproduct';

/** The atelier's WhatsApp number in international form, without the plus. */
export const ORDER_WHATSAPP_NUMBER = '201027259714';

/** Everything the order message needs, gathered by the bag page. */
export interface IOrderSummaryForWhatsApp {
  readonly reference: string;
  readonly lines: readonly IBagLineView[];
  readonly subtotal: number;
  readonly discount: number;
  readonly promo: string | null;
  readonly deliveryFee: number;
  readonly total: number;
  readonly name: string;
  readonly phone: string;
  readonly address: string;
  readonly city: string;
  readonly note: string;
  readonly giftWrap: boolean;
}

/**
 * Writes the order out as plain lines, Arabic and English together, so the
 * customer can read it over before pressing send in WhatsApp. One function so
 * the wording is easy to change in one place.
 */
export function buildOrderMessage(order: IOrderSummaryForWhatsApp): string {
  const lines: string[] = [];

  lines.push('طلب جديد من SEHR');
  lines.push('New order from SEHR');
  lines.push(`Reference: ${order.reference}`);
  lines.push('');

  for (const line of order.lines) {
    lines.push(
      `${line.product.name}, ${line.ml} ml, x${line.qty}, ${formatEgp(line.lineTotal)}`,
    );
  }

  lines.push('');
  lines.push(`Subtotal / المجموع الفرعي: ${formatEgp(order.subtotal)}`);

  if (order.discount > 0) {
    lines.push(
      `Discount / الخصم (${order.promo ?? 'code'}): -${formatEgp(order.discount)}`,
    );
  }

  lines.push(
    order.deliveryFee > 0
      ? `Delivery / التوصيل: ${formatEgp(order.deliveryFee)}`
      : 'Delivery / التوصيل: Complimentary',
  );
  lines.push(`Total / الإجمالي: ${formatEgp(order.total)}`);

  if (order.name || order.phone || order.address) {
    lines.push('');
    if (order.name) {
      lines.push(`Name / الاسم: ${order.name}`);
    }
    if (order.phone) {
      lines.push(`Phone / الهاتف: ${order.phone}`);
    }
    const address = [order.address, order.city].filter(Boolean).join(', ');
    if (address) {
      lines.push(`Address / العنوان: ${address}`);
    }
  }

  if (order.note.trim()) {
    lines.push(`Note / ملاحظة: ${order.note.trim()}`);
  }
  if (order.giftWrap) {
    lines.push('Gift wrap / تغليف هدية: Yes');
  }

  lines.push('');
  lines.push('Sent from the SEHR store');

  return lines.join('\n');
}

/** The wa.me link that opens WhatsApp with the order already written. */
export function whatsappOrderLink(order: IOrderSummaryForWhatsApp): string {
  return `https://wa.me/${ORDER_WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderMessage(order))}`;
}
