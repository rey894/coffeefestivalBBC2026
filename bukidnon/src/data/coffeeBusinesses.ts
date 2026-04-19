export interface CoffeeBusiness {
  id: string;
  name: string;
  type: 'farm' | 'roastery' | 'café' | 'retailer';
  description: string;
  municipality: string;
  address: string;
  phone: string;
  email: string;
  website?: string;
  facebook?: string;
  instagram?: string;
  hours: string;
  image: string;
  tags: string[];
  featured: boolean;
  lat: number;
  lng: number;
}

export const coffeeBusinesses: CoffeeBusiness[] = [
  {
    id: '1',
    name: 'Valencia Heritage Coffee Farm',
    type: 'farm',
    description: 'Premium arabica coffee farm with sustainable farming practices and tourist-friendly guided tours.',
    municipality: 'Valencia',
    address: 'Barangay Tongantongan, Valencia, Bukidnon',
    phone: '+63 912 345 6789',
    email: 'info@valenciacoffee.ph',
    website: 'www.valenciacoffee.ph',
    hours: 'Monday-Friday: 7:00 AM - 5:00 PM',
    image: 'https://images.pexels.com/photos/4226761/pexels-photo-4226761.jpeg',
    tags: ['Premium Arabica Beans', 'Organic Coffee'],
    featured: true,
    lat: 7.9063,
    lng: 125.0942,
  },
  {
    id: '2',
    name: 'Malaybalay Artisan Roastery',
    type: 'roastery',
    description: 'Craft coffee roastery specializing in small-batch roasting and unique flavor profiles.',
    municipality: 'Malaybalay',
    address: 'Purok 5, Barangay Casisang, Malaybalay City, Bukidnon',
    phone: '+63 918 765 4321',
    email: 'hello@malaybalayroastery.com',
    hours: 'Monday-Saturday: 6:00 AM - 8:00 PM',
    image: 'https://images.pexels.com/photos/4226923/pexels-photo-4226923.jpeg',
    tags: ['Artisan Roasted Coffee', 'Coffee Equipment'],
    featured: true,
    lat: 8.1575,
    lng: 125.1278,
  },
  {
    id: '3',
    name: 'Manolo Fortich Coffee House',
    type: 'café',
    description: 'Cozy café serving locally sourced coffee with traditional Filipino pastries and mountain views.',
    municipality: 'Manolo Fortich',
    address: 'National Highway, Manolo Fortich, Bukidnon',
    phone: '+63 905 123 4567',
    email: 'orders@manolocafe.ph',
    hours: 'Daily: 7:00 AM - 9:00 PM',
    image: 'https://images.pexels.com/photos/887723/pexels-photo-887723.jpeg',
    tags: ['Coffee Drinks', 'Local Pastries'],
    featured: false,
    lat: 8.3667,
    lng: 124.8667,
  },
  {
    id: '4',
    name: 'Lantapan Organic Coffee Collective',
    type: 'farm',
    description: 'Community-driven organic coffee collective promoting sustainable farming and fair trade practices.',
    municipality: 'Lantapan',
    address: 'Barangay Songco, Lantapan, Bukidnon',
    phone: '+63 917 888 9999',
    email: 'collective@lantapanorganic.ph',
    hours: 'Monday-Friday: 8:00 AM - 4:00 PM',
    image: 'https://images.pexels.com/photos/4226761/pexels-photo-4226761.jpeg',
    tags: ['Organic Coffee Beans', 'Fair Trade Coffee'],
    featured: true,
    lat: 7.9833,
    lng: 125.0333,
  },
];

export const pcqcChampions = [
  {
    rank: 1,
    name: 'Manolito Garces',
    farm: 'Finca de Garces',
    municipality: 'Pangantucan',
    score: 84.02,
    type: 'Arabica Estate Farm',
    rankColor: 'bg-yellow-500 text-yellow-900',
  },
  {
    rank: 2,
    name: 'Adelina Tarino',
    farm: 'Daraghuyan Ancestral Domain',
    municipality: 'Malaybalay City',
    score: 82.94,
    type: 'Arabica Estate Farm',
    rankColor: 'bg-gray-300 text-gray-800',
  },
  {
    rank: 4,
    name: 'Maynard Joseph Garces',
    farm: 'Granja Alegre',
    municipality: 'Pangantucan',
    score: null,
    type: 'Arabica Smallholder Farm',
    rankColor: 'bg-amber-600 text-white',
  },
];
