export type BusinessType = 'farm' | 'roastery' | 'café' | 'retailer';

export interface CoffeeBusiness {
  id: string;
  name: string;
  type: BusinessType;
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

export interface PcqcChampion {
  rank: number;
  name: string;
  farm: string;
  municipality: string;
  score: number | null;
  type: string;
  rankColor: string;
}

/* Coffee business data – farms */
export const coffeeBusinesses: CoffeeBusiness[] = [
  {
    id: 'farm-001',
    name: 'Imdalsa Coffee Farm',
    type: 'farm',
    description:
      'Traditional & modern coffee farm training center offering farm-to-cup education with 10 modules on coffee farming techniques and high-production methods.',
    municipality: 'Malaybalay City',
    address: 'Diversion Road, Brgy. Dalwangan, Malaybalay City, Bukidnon',
    phone: '+63 997 128 1822',
    email: '',
    website: '',
    facebook: 'CON AMOR OR IMDALSA COFFEE',
    instagram: '',
    hours: 'By appointment',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepZkCnHAHEOyTfA0Gcwp8EVdgHuhS3dhbkz6vr7Sei49MnzGj6-ieovceX_X6IQ8p75iF2llFQpQjsLALm1TBsjnXX_B8dsVQRxAbd7WlGbtLvmUkMX9QXuzBsthieW5gBMPoFjvw',
    tags: ['Training Center', 'Farm-to-Cup', 'Coffee Education'],
    featured: false,
    lat: 8.1802657,
    lng: 125.0536609,
  },
  {
    id: 'farm-002',
    name: 'Binahon Agroforestry Farm',
    type: 'farm',
    description:
      'Farm tourism destination offering accommodation, camping, events venue, training services, and sustainable agriculture demonstrations.',
    municipality: 'Lantapan',
    address: 'P3 Bol-ogan, Songco, Lantapan, Bukidnon',
    phone: '+63 956 401 5984',
    email: '',
    website: '',
    facebook: 'binahonagroforestryfarm',
    instagram: '',
    hours: 'By appointment',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepdIgL8QlxgdkSSgHd2w12TSz89hlEas6CmOzppkob04KZhhvVcuoDj1-JKaLR5ujB7KmtkzMSEGqz127QgJwipesQdtdLGL57RGiHzF4XnPeR3-I76HKZUpk1s4gwb8-wFQChq',
    tags: ['Agroforestry', 'Farm Tourism', 'Training', 'Camping'],
    featured: true,
    lat: 8.0568125,
    lng: 124.9288125,
  },
  {
    id: 'farm-003',
    name: 'BBIC Farm (Bob Barrio Integrated Coffee Farm)',
    type: 'farm',
    description: 'Robusta coffee experience and integrated coffee farming.',
    municipality: 'Pangantucan',
    address: 'Pangantucan, Bukidnon',
    phone: '+63 953 251 5579',
    email: '',
    website: '',
    facebook: '',
    instagram: '',
    hours: 'By appointment',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepDwBlLne0bSfQ0Nlct2i73o69ky6pMPCi6x5UTN6T8jgpUtug7EccUR94cmECjaWO8IgEULL5TYoDyJ-yAX8TP1YOGb8i0ICdDt1fH3wet1R7mpKSkKwQUvtxA2okuwpPKgSUCGBNu2yvM',
    tags: ['Robusta', 'Coffee Experience'],
    featured: false,
    lat: 7.8303222,
    lng: 124.7975505,
  },
  {
    id: 'farm-004',
    name: 'The Coffee Page Farm',
    type: 'farm',
    description: 'Coffee shop and coffee trading farm in Lantapan.',
    municipality: 'Lantapan',
    address: 'Alanib, Lantapan, Bukidnon',
    phone: '+63 966 204 6582',
    email: '',
    website: '',
    facebook: 'The Coffee Page Farm',
    instagram: '',
    hours: 'Daily',
    image: 'https://storage.readdy-site.link/project_files/b3f87e5a-f8a7-41ef-a35a-8f936a7cbfc5/ee9149e1-6c54-4748-91f3-8ceece2641d9_the-coffee-page.jpg?v=d4c5e705865e41880b0df9b1317ada28',
    tags: ['Coffee Shop', 'Trading'],
    featured: false,
    lat: 8.0420043,
    lng: 124.9981945,
  },
  {
    id: 'farm-005',
    name: 'ITMPC (Inhandig Tribal Multi-Purpose Cooperative)',
    type: 'farm',
    description: 'Farm tour and coffee processing cooperative.',
    municipality: 'Malaybalay City',
    address: 'Ulanguhon, Dalwangan, Malaybalay City, Bukidnon',
    phone: '+63 997 518 7955',
    email: '',
    website: '',
    facebook: '',
    instagram: '',
    hours: 'By appointment',
    image: 'https://storage.readdy-site.link/project_files/b3f87e5a-f8a7-41ef-a35a-8f936a7cbfc5/e9e4e398-69d1-4406-b99e-0cd1c0c86fe9_inhandig.jpg?v=958fb6d2802b7659e750bab7b9fdf9e7',
    tags: ['Cooperative', 'Processing', 'Farm Tour'],
    featured: false,
    lat: 8.0420043,
    lng: 124.9981945,
  },
  {
    id: 'farm-006',
    name: 'Milalittra Farmers Agriculture Cooperative',
    type: 'farm',
    description:
      'Seed-to-cup coffee experience in an Indigenous community with award-winning coffee processing.',
    municipality: 'Talakag',
    address: 'Miarayon Region, Talakag, Bukidnon',
    phone: '+63 961 032 4482',
    email: '',
    website: '',
    facebook: 'Milalittracoffee',
    instagram: '',
    hours: 'By appointment',
    image: 'https://lh3.googleusercontent.com/p/AF1QipPwwVd0VmA16qAoVxpX7gUIANaNXUPEGDXn7gTt',
    tags: ['Indigenous', 'Seed-to-Cup', 'Award-winning'],
    featured: true,
    lat: 8.0268498,
    lng: 124.8049589,
  },
  {
    id: 'farm-007',
    name: 'Curve Coffee Collaborators',
    type: 'farm',
    description:
      'Fully mechanized coffee processing facility focused on responsible coffee production.',
    municipality: 'Pangantucan',
    address: 'Pigtauranan, Pangantucan, Bukidnon',
    phone: '+63 917 103 1049',
    email: '',
    website: '',
    facebook: 'Curve Coffee Collaborators',
    instagram: '',
    hours: 'By appointment',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerEMmuXJhlQaXkCDjPSSsFyk3vKZNzPtk0igsyHazPKXPY7lkt3brtn5UoG1rDKrjBdTKdsOcRqNQSLyU9OA61TNSQkwMBjtcnsTlFP1ELjhRQGci0c3jLgbJjE99tdPf4rfag',
    tags: ['Processing Facility', 'Mechanized', 'Coffee'],
    featured: false,
    lat: 7.8303222,
    lng: 124.7975505,
  },
  {
    id: 'farm-008',
    name: 'Finca De Garces',
    type: 'farm',
    description:
      'Coffee farm offering tours, planting, harvesting, processing, and coffee tasting experiences.',
    municipality: 'Pangantucan',
    address: 'New Eden, Pangantucan, Bukidnon',
    phone: '+63 975 064 8549',
    email: '',
    website: '',
    facebook: 'Finca de Garces',
    instagram: '',
    hours: 'By appointment',
    image: 'https://storage.readdy-site.link/project_files/b3f87e5a-f8a7-41ef-a35a-8f936a7cbfc5/5363bda0-3ac1-4520-a5fd-22d56f7fd5ca_finca.jpg?v=da279cba88e626961958566b6b62b516',
    tags: ['Farm Tour', 'Arabica', 'Experience'],
    featured: true,
    lat: 7.899362,
    lng: 124.84063,
  },
  {
    id: 'farm-009',
    name: 'Fructifero Farm',
    type: 'farm',
    description:
      'Farm tour showcasing coffee production, regenerative agriculture, and farm systems.',
    municipality: 'Maramag',
    address: 'Bagong Silang, Maramag, Bukidnon',
    phone: '+63 950 484 6649',
    email: '',
    website: '',
    facebook: '',
    instagram: '',
    hours: 'By appointment',
    image: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwer4wDu06QoW6Ixy4nJ9TJ5XGsqnOcT4UBY160ZD6-yW-awx9uE_aTDDDNJTXllIN1yu3A5AO5dVdrQXuqSCRLb8TNPu4KEcyWVIhRwdeTYZGsIZiYWTUMNqp6xD66nQBtMWIgkH',
    tags: ['Regenerative Agriculture', 'Coffee Farm', 'Tour'],
    featured: false,
    lat: 7.7987583,
    lng: 124.9680207,
  },
];

/* Additional mock data (currently commented out) */
// export const coffeeBusinesses: CoffeeBusiness[] = [ ... ];

/* PCQC Champions */
export const pcqcChampions: PcqcChampion[] = [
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

/* Coffee statistics */
export const coffeeStats = [
  { value: '47+', label: 'Coffee Farms', icon: 'ri-plant-line' },
  { value: '12', label: 'Municipalities', icon: 'ri-map-pin-line' },
  { value: '1,400', label: 'Meters MASL', icon: 'ri-landscape-line' },
  { value: '84.02', label: 'PCQC Top Score', icon: 'ri-award-line' },
];