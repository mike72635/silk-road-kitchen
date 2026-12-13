export type Category = 'Mains' | 'Salads';

export class MenuItem {
  id: string;
  name: string;
  category: Category;
  priceUZS: number;
  preparationMinutes: number;
  description: string;
  imageKey: string;

  constructor(id: string, name: string, category: Category, priceUZS: number,
    preparationMinutes: number, description: string, imageKey: string) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.priceUZS = priceUZS;
    this.preparationMinutes = preparationMinutes;
    this.description = description;
    this.imageKey = imageKey;
  }
}
