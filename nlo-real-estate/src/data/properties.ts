import { Property } from './types';

export const properties: Property[] = [
  {
    id: '1',
    title: 'The Lily Pad Luxury Suite',
    street: '123 Lakeside Dr, Minneapolis, MN',
    bedrooms: 2,
    bathrooms: 2,
    price: 2450,
    type: 'Apartment',
    description: 'Experience luxury living at its finest. This suite offers stunning lake views, modern amenities, and a spacious open-concept design.',
    images: [
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: true
  },
  {
    id: '2',
    title: 'Skyline View Penthouse',
    street: '456 Downtown Ave, Minneapolis, MN',
    bedrooms: 3,
    bathrooms: 3,
    price: 4200,
    type: 'Penthouse',
    description: 'Breathtaking 360-degree views of the Minneapolis skyline. Floor-to-ceiling windows and premium finishes throughout.',
    images: [
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: true
  },
  {
    id: '3',
    title: 'Urban Loft Living',
    street: '789 Warehouse District, Minneapolis, MN',
    bedrooms: 1,
    bathrooms: 1,
    price: 1850,
    type: 'Loft',
    description: 'Industrial charm meets modern comfort. Exposed brick, high ceilings, and a vibrant neighborhood atmosphere.',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1536376074432-ca02455d7263?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: true
  },
  {
    id: '4',
    title: 'Garden Terrace Apartment',
    street: '101 Green Way, St. Paul, MN',
    bedrooms: 2,
    bathrooms: 1,
    price: 2100,
    type: 'Apartment',
    description: 'Quiet and serene living with a private garden terrace. Perfect for those who love outdoor space in the city.',
    images: [
      'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1527359443443-84a48abc7df0?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: false
  },
  {
    id: '5',
    title: 'Modern Studio Prime',
    street: '202 University Ave, Minneapolis, MN',
    bedrooms: 0,
    bathrooms: 1,
    price: 1400,
    type: 'Studio',
    description: 'Efficient and stylish studio apartment in the heart of the university district. All utilities included.',
    images: [
      'https://images.unsplash.com/photo-1536376074432-ca02455d7263?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: false
  },
  {
    id: '6',
    title: 'Family Comfort Home',
    street: '303 Suburban Ln, Edina, MN',
    bedrooms: 4,
    bathrooms: 3,
    price: 3500,
    type: 'House',
    description: 'Spacious family home with a large backyard and modern kitchen. Located in a top-rated school district.',
    images: [
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&q=80&w=1000',
      'https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&q=80&w=1000'
    ],
    featured: false
  }
];
