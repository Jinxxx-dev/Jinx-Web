export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
}

export const products: Record<string, Product[]> = {
  tshirts: [
    {
      id: 'tshirt-1',
      name: 'Classic JINX Tee',
      price: 899,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop',
      category: 'tshirts',
    },
    {
      id: 'tshirt-2',
      name: 'Premium Cotton Tee',
      price: 999,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop',
      category: 'tshirts',
    },
    {
      id: 'tshirt-3',
      name: 'Oversized JINX Logo',
      price: 1099,
      image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a864?w=400&h=500&fit=crop',
      category: 'tshirts',
    },
    {
      id: 'tshirt-4',
      name: 'Vintage Wash Tee',
      price: 949,
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=500&fit=crop',
      category: 'tshirts',
    },
    {
      id: 'tshirt-5',
      name: 'Minimalist Design',
      price: 849,
      image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=500&fit=crop',
      category: 'tshirts',
    },
  ],
  hoodies: [
    {
      id: 'hoodie-1',
      name: 'Classic JINX Hoodie',
      price: 2499,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop',
      category: 'hoodies',
    },
    {
      id: 'hoodie-2',
      name: 'Premium Zip Hoodie',
      price: 2799,
      image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop',
      category: 'hoodies',
    },
    {
      id: 'hoodie-3',
      name: 'Oversized Comfort Hoodie',
      price: 2699,
      image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=500&fit=crop',
      category: 'hoodies',
    },
    {
      id: 'hoodie-4',
      name: 'Graphic Print Hoodie',
      price: 2899,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop',
      category: 'hoodies',
    },
  ],
  pyjamas: [
    {
      id: 'pyjama-1',
      name: 'Comfort Sleep Set',
      price: 1799,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
      category: 'pyjamas',
    },
    {
      id: 'pyjama-2',
      name: 'Premium Cotton PJs',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop',
      category: 'pyjamas',
    },
    {
      id: 'pyjama-3',
      name: 'Relaxed Fit Sleepwear',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=500&fit=crop',
      category: 'pyjamas',
    },
    {
      id: 'pyjama-4',
      name: 'Luxury Nightwear Set',
      price: 2199,
      image: 'https://images.unsplash.com/photo-1617137968427-85924c800a22?w=400&h=500&fit=crop',
      category: 'pyjamas',
    },
  ],
  shorts: [
    {
      id: 'short-1',
      name: 'Classic JINX Shorts',
      price: 1299,
      image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop',
      category: 'shorts',
    },
    {
      id: 'short-2',
      name: 'Athletic Shorts',
      price: 1399,
      image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop',
      category: 'shorts',
    },
    {
      id: 'short-3',
      name: 'Casual Comfort Shorts',
      price: 1199,
      image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400&h=500&fit=crop',
      category: 'shorts',
    },
    {
      id: 'short-4',
      name: 'Premium Cargo Shorts',
      price: 1499,
      image: 'https://images.unsplash.com/photo-1506629082955-511b1aa562c8?w=400&h=500&fit=crop',
      category: 'shorts',
    },
  ],
  'track-pants': [
    {
      id: 'track-1',
      name: 'Classic Track Pants',
      price: 1899,
      image: 'https://images.unsplash.com/photo-1506629905607-0c0c0b5e5c1a?w=400&h=500&fit=crop',
      category: 'track-pants',
    },
    {
      id: 'track-2',
      name: 'Premium Joggers',
      price: 2099,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop',
      category: 'track-pants',
    },
    {
      id: 'track-3',
      name: 'Comfort Fit Track',
      price: 1999,
      image: 'https://images.unsplash.com/photo-1506629905607-0c0c0b5e5c1a?w=400&h=500&fit=crop',
      category: 'track-pants',
    },
    {
      id: 'track-4',
      name: 'Athletic Track Pants',
      price: 2199,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=500&fit=crop',
      category: 'track-pants',
    },
  ],
};

export const categorySlugs = {
  tshirts: 'T-shirts',
  hoodies: 'Hoodies',
  pyjamas: 'Pyjamas',
  shorts: 'Shorts',
  'track-pants': 'Casual Track Pants',
};
