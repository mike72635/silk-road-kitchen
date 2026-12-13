import type { PreOrder } from '../models/pre-order.ts';

type KitchenNotice = { confirmationNumber: string; items: { name: string; quantity: number }[]; startAt: Date; cancelled: boolean };
export class Kitchen {
  notifications: KitchenNotice[] = [];
  submitPreOrder(order: PreOrder) {
    this.notifications.push({ confirmationNumber: order.booking.confirmationNumber,
      items: order.items.map(item => ({ name: item.menuItem.name, quantity: item.quantity })),
      startAt: order.kitchenStartAt(), cancelled: false });
    return 'acknowledged';
  }
  cancelPreOrder(confirmationNumber: string) {
    const notice = this.notifications.find(item => item.confirmationNumber === confirmationNumber);
    if (notice) notice.cancelled = true;
  }
}
