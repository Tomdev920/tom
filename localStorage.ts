import { StoreData, Category, Product, Banner } from '@/types/store';

const STORAGE_KEY = 'tomstore_data';
const ADMIN_PASSWORD = 'Tamer1230';

export const getStoredData = (): StoreData => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (error) {
    console.error('Error loading store data:', error);
  }
  
  return getDefaultData();
};

export const saveStoreData = (data: StoreData): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    
    // إرسال إشعار للموقع الرئيسي لإعادة التحميل
    window.dispatchEvent(new CustomEvent('tomstore-update'));
  } catch (error) {
    console.error('Error saving store data:', error);
  }
};

export const verifyAdminPassword = (password: string): boolean => {
  return password === ADMIN_PASSWORD;
};

export const getDefaultData = (): StoreData => {
  return {
    categories: [
      {
        id: 'pubg',
        name: 'شدات PUBG',
        description: 'احصل على شدات PUBG بأفضل الأسعار',
        icon: '🎮',
        image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400',
        color: 'from-orange-500 to-red-600',
        products: [
          {
            id: 'pubg-60',
            name: '60 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100% - تسليم فوري',
            price: 55,
            image: 'https://cdn.gamingcfg.com/media/product/6b9af/pubg-mobile-60-uc.webp',
            category: 'pubg',
            inStock: true,
            isNew: true
          },
          {
            id: 'pubg-90',
            name: '90 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 95,
            image: 'https://cdn.gamingcfg.com/media/product/6b9af/pubg-mobile-60-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-325',
            name: '325 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100% - الأكثر مبيعاً',
            price: 255,
            image: 'https://cdn.gamingcfg.com/media/product/aac79/pubg-mobile-325-uc.webp',
            category: 'pubg',
            inStock: true,
            isFeatured: true
          },
          {
            id: 'pubg-355',
            name: '355 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 285,
            image: 'https://cdn.gamingcfg.com/media/product/aac79/pubg-mobile-325-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-415',
            name: '415 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 340,
            image: 'https://cdn.gamingcfg.com/media/product/aac79/pubg-mobile-325-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-660',
            name: '660 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100% - عرض مميز',
            price: 485,
            image: 'https://cdn.gamingcfg.com/media/product/9c7b8/pubg-mobile-660-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-720',
            name: '720 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 530,
            image: 'https://cdn.gamingcfg.com/media/product/9c7b8/pubg-mobile-660-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-900',
            name: '900 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 710,
            image: 'https://cdn.gamingcfg.com/media/product/9c7b8/pubg-mobile-660-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-1045',
            name: '1045 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 780,
            image: 'https://cdn.gamingcfg.com/media/product/bc4a1/pubg-mobile-1800-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-1320',
            name: '1320 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 1000,
            image: 'https://cdn.gamingcfg.com/media/product/bc4a1/pubg-mobile-1800-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-1800',
            name: '1800 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100% - الأفضل قيمة',
            price: 1200,
            image: 'https://cdn.gamingcfg.com/media/product/bc4a1/pubg-mobile-1800-uc.webp',
            category: 'pubg',
            inStock: true,
            isFeatured: true
          },
          {
            id: 'pubg-1920',
            name: '1920 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100%',
            price: 1325,
            image: 'https://cdn.gamingcfg.com/media/product/bc4a1/pubg-mobile-1800-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-3850',
            name: '3850 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100% - باقة كبيرة',
            price: 2280,
            image: 'https://cdn.gamingcfg.com/media/product/bc4a1/pubg-mobile-1800-uc.webp',
            category: 'pubg',
            inStock: true
          },
          {
            id: 'pubg-5800',
            name: '5800 شدة PUBG UC',
            description: 'شدات PUBG مضمونة 100% - الباقة الأكبر',
            price: 3700,
            image: 'https://cdn.gamingcfg.com/media/product/bc4a1/pubg-mobile-1800-uc.webp',
            category: 'pubg',
            inStock: true,
            isFeatured: true
          }
        ]
      },
      {
        id: 'efootball',
        name: 'كوينات eFootball',
        description: 'كوينات بيس موبايل بأسعار مناسبة - شحن مباشر للحساب',
        icon: '⚽',
        image: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=400',
        color: 'from-green-500 to-blue-600',
        products: [
          {
            id: 'pes-130',
            name: '130 كوين eFootball',
            description: 'كوينات بيس موبايل سريعة ومضمونة - شحن مباشر',
            price: 80,
            image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300',
            category: 'efootball',
            inStock: true,
            isNew: true
          },
          {
            id: 'pes-300',
            name: '300 كوين eFootball',
            description: 'كوينات بيس موبايل - شحن مباشر للحساب',
            price: 170,
            image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300',
            category: 'efootball',
            inStock: true
          },
          {
            id: 'pes-550',
            name: '550 كوين eFootball',
            description: 'كوينات بيس موبايل - عرض رائع - شحن مباشر',
            price: 295,
            image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300',
            category: 'efootball',
            inStock: true,
            isFeatured: true
          },
          {
            id: 'pes-750',
            name: '750 كوين eFootball',
            description: 'كوينات بيس موبايل - شحن مباشر للحساب',
            price: 380,
            image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300',
            category: 'efootball',
            inStock: true
          },
          {
            id: 'pes-1040',
            name: '1040 كوين eFootball',
            description: 'كوينات بيس موبايل - قيمة ممتازة - شحن مباشر',
            price: 515,
            image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300',
            category: 'efootball',
            inStock: true
          },
          {
            id: 'pes-2130',
            name: '2130 كوين eFootball',
            description: 'كوينات بيس موبايل - الخيار الأمثل - شحن مباشر',
            price: 990,
            image: 'https://images.unsplash.com/photo-1579952363873-27d3bfad9c0d?w=300',
            category: 'efootball',
            inStock: true,
            isFeatured: true
          }
        ]
      },
      {
        id: 'roblox',
        name: 'كوينات Roblox',
        description: 'Robux بأسعار تنافسية',
        icon: '🎲',
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400',
        color: 'from-purple-500 to-pink-600',
        products: [
          {
            id: 'robux-40',
            name: '40 Robux',
            description: 'كوينات روبلوكس أصلية ومضمونة',
            price: 45,
            image: 'https://tr.rbxcdn.com/38c6edcb50633730ff4cf39ac8859840/150/150/Hat/Png',
            category: 'roblox',
            inStock: true,
            isNew: true
          },
          {
            id: 'robux-80',
            name: '80 Robux',
            description: 'كوينات روبلوكس أصلية ومضمونة',
            price: 75,
            image: 'https://tr.rbxcdn.com/38c6edcb50633730ff4cf39ac8859840/150/150/Hat/Png',
            category: 'roblox',
            inStock: true
          },
          {
            id: 'robux-800',
            name: '800 Robux',
            description: 'كوينات روبلوكس أصلية ومضمونة - قيمة رائعة',
            price: 600,
            image: 'https://tr.rbxcdn.com/38c6edcb50633730ff4cf39ac8859840/150/150/Hat/Png',
            category: 'roblox',
            inStock: true,
            isFeatured: true
          },
          {
            id: 'robux-1700',
            name: '1700 Robux',
            description: 'كوينات روبلوكس أصلية ومضمونة - الأفضل قيمة',
            price: 1150,
            image: 'https://tr.rbxcdn.com/38c6edcb50633730ff4cf39ac8859840/150/150/Hat/Png',
            category: 'roblox',
            inStock: true,
            isFeatured: true
          }
        ]
      },
      {
        id: 'pubg-accounts',
        name: 'بيع حسابات ببجي💗',
        description: 'حسابات ببجي مميزة بمستويات عالية وسكنات نادرة',
        icon: '💗',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
        color: 'from-pink-500 to-rose-600',
        products: [
          {
            id: 'pubg-account-1',
            name: 'حساب ببجي لفل 80 مع سكنات نادرة',
            description: 'حساب ببجي موبايل مستوى 80، يحتوي على سكنات نادرة وأسلحة مطورة',
            price: 850,
            originalPrice: 1200,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300',
            category: 'pubg-accounts',
            inStock: true,
            isNew: true,
            isFeatured: true,
            videos: [
              'https://www.w3schools.com/html/mov_bbb.mp4'
            ],
            mediaGallery: [
              'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=300',
              'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=300',
              'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300'
            ]
          },
          {
            id: 'pubg-account-2',
            name: 'حساب ببجي لفل 65 مع طقم جلاكسي',
            description: 'حساب ببجي مع طقم جلاكسي الحصري وعربة قديمة',
            price: 650,
            originalPrice: 900,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300',
            category: 'pubg-accounts',
            inStock: true,
            videos: [
              'https://www.w3schools.com/html/mov_bbb.mp4'
            ],
            mediaGallery: [
              'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=300',
              'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=300'
            ]
          },
          {
            id: 'pubg-account-3',
            name: 'حساب ببجي لفل 100 مع جميع الأطقم',
            description: 'حساب ببجي مكسيمم لفل مع جميع الأطقم والسكنات النادرة',
            price: 1500,
            originalPrice: 2000,
            image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300',
            category: 'pubg-accounts',
            inStock: true,
            isFeatured: true,
            videos: [
              'https://www.w3schools.com/html/mov_bbb.mp4'
            ],
            mediaGallery: [
              'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=300',
              'https://images.unsplash.com/photo-1605810230434-7631ac76ec81?w=300',
              'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=300',
              'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300'
            ]
          }
        ]
      },
      {
        id: 'social',
        name: 'متابعين Instagram',
        description: 'زيادة متابعين حقيقيين لإنستجرام',
        icon: '📱',
        image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400',
        color: 'from-pink-500 to-purple-600',
        products: [
          {
            id: 'insta-500',
            name: '500 متابع إنستجرام',
            description: 'متابعين حقيقيين وآمنين 100%',
            price: 50,
            image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=300',
            category: 'social',
            inStock: true,
            isNew: true
          },
          {
            id: 'insta-1000',
            name: '1000 متابع إنستجرام',
            description: 'متابعين حقيقيين وآمنين 100% - الأكثر مبيعاً',
            price: 100,
            image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=300',
            category: 'social',
            inStock: true,
            isFeatured: true
          },
          {
            id: 'insta-2000',
            name: '2000 متابع إنستجرام',
            description: 'متابعين حقيقيين وآمنين 100% - قيمة ممتازة',
            price: 190,
            image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=300',
            category: 'social',
            inStock: true
          },
          {
            id: 'insta-20000',
            name: '20000 متابع إنستجرام',
            description: 'متابعين حقيقيين وآمنين 100% - باقة احترافية',
            price: 850,
            image: 'https://images.unsplash.com/photo-1611262588024-d12430b98920?w=300',
            category: 'social',
            inStock: true,
            isFeatured: true
          }
        ]
      },
      {
        id: 'special',
        name: 'العروض الخاصة',
        description: 'عروض حصرية ومميزة',
        icon: '🎁',
        image: 'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?w=400',
        color: 'from-yellow-500 to-orange-600',
        products: [
          {
            id: 'azdehar-full',
            name: 'شحن ازدهار كامل',
            description: '3 كريستالات حمراء + 1 ماتيريال + عملات G + 650 شدة - شحن عبر ID و QR',
            price: 600,
            image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=300',
            category: 'special',
            inStock: true,
            isFeatured: true,
            isNew: true
          }
        ]
      }
    ],
    featuredProducts: [],
    banners: [
      {
        id: 'welcome',
        title: 'مرحباً بك في TOM STORE',
        subtitle: 'أفضل متجر للألعاب والسوشيال ميديا',
        image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200',
        isActive: true
      }
    ],
    settings: {
      storeName: 'TOM STORE',
      logoUrl: '',
      contactInfo: {
        whatsapp: '+201065290347',
        telegram: '@tomstore',
        instagram: '@tomstore',
        email: 'info@tomstore.com',
        vodafoneCash: '01065290347'
      },
      paymentMethods: ['فودافون كاش', 'فيزا', 'ماستركارد', 'مدى'],
      deliveryInfo: 'التسليم فوري خلال 5-10 دقائق'
    }
  };
};