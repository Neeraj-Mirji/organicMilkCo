
export interface Recipe {
  recipeName: string;
  description: string;
  ingredients: string[];
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
