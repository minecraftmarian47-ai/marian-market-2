export type Product = {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  account_level: number | null;
  diamonds: number | null;
  status: 'available' | 'sold';
  created_at: string;
};
