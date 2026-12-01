export type Temperature = 'HOT' | 'COLD';

export type Category = {
  id: string;
  parentId: string | null;
  name: string;
  subtitle: string | null;
  icon: string | null;
  sortOrder: number;
  active: boolean;
};

export type Product = {
  id: string;
  categoryId: string;
  name: string;
  description: string | null;
  imageUrl: string | null;
  basePrice: number;
  sizeMl: number | null;
  temperature: Temperature | null;
  isUpsell: boolean;
  active: boolean;
  soldOut: boolean;
};

export type Menu = {
  categories: Category[];
  products: Product[];
};
