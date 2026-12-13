import { MenuItem } from '../models/menu-item';

export const menu = [
  new MenuItem('plov', 'Tashkent plov', 'Mains', 55000, 60,
    'Slow-cooked rice with beef, carrots, chickpeas and fragrant spices. Our family favourite, made for sharing.', 'plov'),
  new MenuItem('manti', 'Steamed manti', 'Mains', 45000, 35,
    'Tender steamed dumplings filled with beef and onion, served warm with a light dressing.', 'manti'),
  new MenuItem('lagman', 'Lagman', 'Mains', 48000, 25,
    'Noodles with beef, peppers and vegetables in a rich savoury broth.', 'lagman'),
  new MenuItem('salad', 'Achichuk salad', 'Salads', 18000, 10,
    'Fresh tomatoes, thinly sliced onion and herbs. A bright, refreshing partner for plov.', 'salad'),
];

export const dishImages: Record<string, number> = {
  plov: require('@/assets/images/plov.jpg'),
  manti: require('@/assets/images/manti.jpg'),
  lagman: require('@/assets/images/lagman.jpg'),
  salad: require('@/assets/images/salad.jpg'),
};

export function money(amount: number) {
  return new Intl.NumberFormat('en-US').format(amount) + ' UZS';
}
