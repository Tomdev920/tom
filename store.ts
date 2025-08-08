export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  inStock: boolean;
  isNew?: boolean;
  isFeatured?: boolean;
  tags?: string[];
  videos?: string[];
  mediaGallery?: string[];
  mediaType?: 'video' | 'image' | 'account';
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
  image: string;
  color: string;
  products: Product[];
}

export interface StoreData {
  categories: Category[];
  featuredProducts: Product[];
  banners: Banner[];
  settings: StoreSettings;
}

export interface Banner {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  link?: string;
  isActive: boolean;
}

export interface StoreSettings {
  storeName: string;
  logoUrl: string;
  contactInfo: {
    whatsapp: string;
    telegram: string;
    instagram: string;
    email: string;
    vodafoneCash?: string;
  };
  paymentMethods: string[];
  deliveryInfo: string;
}