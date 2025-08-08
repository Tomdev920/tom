import { useEffect, useState } from 'react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CategorySection from '@/components/CategorySection';
import Footer from '@/components/Footer';
import { getStoredData } from '@/utils/localStorage';
import { StoreData } from '@/types/store';

const Index = () => {
  const [storeData, setStoreData] = useState<StoreData | null>(null);

  useEffect(() => {
    const loadData = () => {
      const data = getStoredData();
      setStoreData(data);
    };

    // تحميل البيانات في البداية
    loadData();

    // متابعة التغييرات في localStorage
    const handleStorageChange = () => {
      loadData();
    };

    // إضافة مستمع للتغييرات في localStorage
    window.addEventListener('storage', handleStorageChange);
    
    // إضافة مستمع مخصص للتحديثات المحلية
    window.addEventListener('tomstore-update', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('tomstore-update', handleStorageChange);
    };
  }, []);

  if (!storeData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <div className="w-16 h-16 gradient-primary rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-xl text-muted-foreground">جاري تحميل المتجر...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      
      {/* Categories */}
      <div id="categories-section" className="py-8">
        {storeData.categories.map((category) => (
          <CategorySection key={category.id} category={category} />
        ))}
      </div>

      <Footer />
    </div>
  );
};

export default Index;
