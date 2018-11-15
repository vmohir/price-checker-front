export interface ProductItem {
  id: number;
  name: string;
  url: string;
  price: number;
  pre_price: number;
  unit: string;
  image_url: string;
}

export interface DialogData {
  url: string;
}

export type NavMenu = 'list' | 'test';
