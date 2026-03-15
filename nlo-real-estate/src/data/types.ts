export interface Property {
  id: string;
  title: string;
  street: string;
  bedrooms: number;
  bathrooms: number;
  price: number;
  type: string;
  description: string;
  images: string[];
  featured: boolean;
}

export interface SearchFilters {
  location: string;
  type: string;
  bedrooms: string;
  minPrice: string;
  maxPrice: string;
}
