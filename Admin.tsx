import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import ImageUploader from '@/components/ImageUploader';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { verifyAdminPassword, getStoredData, saveStoreData } from '@/utils/localStorage';
import { StoreData, Product, Category, Banner, StoreSettings } from '@/types/store';
import { Plus, Edit, Trash2, Upload, Eye, EyeOff, Lock, Save, X, Settings, Image as ImageIcon, ShoppingCart, Gamepad2 } from 'lucide-react';
import VideoUploader from '@/components/VideoUploader';
import MediaGalleryUploader from '@/components/MediaGalleryUploader';
import { useToast } from '@/hooks/use-toast';

const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [storeData, setStoreData] = useState<StoreData>(getStoredData());
  const [isEditingProduct, setIsEditingProduct] = useState(false);
  const [isEditingCategory, setIsEditingCategory] = useState(false);
  const [isEditingBanner, setIsEditingBanner] = useState(false);
  const [currentProduct, setCurrentProduct] = useState<Product | null>(null);
  const [currentCategory, setCurrentCategory] = useState<Category | null>(null);
  const [currentBanner, setCurrentBanner] = useState<Banner | null>(null);
  const [isEditingAccount, setIsEditingAccount] = useState(false);
  const [currentAccount, setCurrentAccount] = useState<Product | null>(null);
  const { toast } = useToast();
  const navigate = useNavigate();

  const handleLogin = () => {
    if (verifyAdminPassword(password)) {
      setIsAuthenticated(true);
      toast({
        title: "تم تسجيل الدخول بنجاح",
        description: "مرحباً بك في لوحة التحكم",
      });
    } else {
      toast({
        title: "خطأ في كلمة المرور",
        description: "كلمة المرور غير صحيحة",
        variant: "destructive",
      });
    }
  };

  const handleSaveData = () => {
    saveStoreData(storeData);
    toast({
      title: "تم حفظ التغييرات",
      description: "تم حفظ جميع التحديثات بنجاح",
    });
  };

  const handleAddProduct = (categoryId: string) => {
    const newProduct: Product = {
      id: `product-${Date.now()}`,
      name: 'منتج جديد',
      description: 'وصف المنتج الجديد',
      price: 10,
      image: 'https://via.placeholder.com/300x200?text=منتج+جديد',
      category: categoryId,
      inStock: true,
      isNew: true,
      isFeatured: false
    };

    setStoreData(prev => ({
      ...prev,
      categories: prev.categories.map(cat =>
        cat.id === categoryId
          ? { ...cat, products: [...cat.products, newProduct] }
          : cat
      )
    }));

    // Open edit dialog immediately for new product
    setCurrentProduct(newProduct);
    setIsEditingProduct(true);
    
    toast({
      title: "تم إضافة منتج جديد",
      description: "يمكنك الآن تعديل تفاصيل المنتج",
    });
  };

  const handleEditProduct = (product: Product) => {
    setCurrentProduct(product);
    setIsEditingProduct(true);
  };

  const handleUpdateProduct = (updatedProduct: Product) => {
    const newStoreData = {
      ...storeData,
      categories: storeData.categories.map(cat =>
        cat.id === updatedProduct.category
          ? {
              ...cat,
              products: cat.products.map(p =>
                p.id === updatedProduct.id ? updatedProduct : p
              )
            }
          : cat
      )
    };
    
    setStoreData(newStoreData);
    saveStoreData(newStoreData); // حفظ تلقائي
    setIsEditingProduct(false);
    setCurrentProduct(null);
    
    toast({
      title: "تم تحديث المنتج",
      description: "تم حفظ تعديلات المنتج بنجاح",
    });
  };

  const handleDeleteProduct = (productId: string, categoryId: string) => {
    setStoreData(prev => ({
      ...prev,
      categories: prev.categories.map(cat =>
        cat.id === categoryId
          ? { ...cat, products: cat.products.filter(p => p.id !== productId) }
          : cat
      )
    }));
    
    toast({
      title: "تم حذف المنتج",
      description: "تم حذف المنتج من القائمة",
      variant: "destructive",
    });
  };

  // Category Management Functions
  const handleAddCategory = () => {
    const newCategory: Category = {
      id: `category-${Date.now()}`,
      name: 'قسم جديد',
      description: 'وصف القسم الجديد',
      icon: '🆕',
      image: 'https://via.placeholder.com/400x200?text=قسم+جديد',
      color: '#6366f1',
      products: []
    };

    setStoreData(prev => ({
      ...prev,
      categories: [...prev.categories, newCategory]
    }));

    setCurrentCategory(newCategory);
    setIsEditingCategory(true);
    
    toast({
      title: "تم إضافة قسم جديد",
      description: "يمكنك الآن تعديل تفاصيل القسم",
    });
  };

  const handleEditCategory = (category: Category) => {
    setCurrentCategory(category);
    setIsEditingCategory(true);
  };

  const handleUpdateCategory = (updatedCategory: Category) => {
    const newStoreData = {
      ...storeData,
      categories: storeData.categories.map(cat =>
        cat.id === updatedCategory.id ? updatedCategory : cat
      )
    };
    
    setStoreData(newStoreData);
    saveStoreData(newStoreData); // حفظ تلقائي
    setIsEditingCategory(false);
    setCurrentCategory(null);
    
    toast({
      title: "تم تحديث القسم",
      description: "تم حفظ تعديلات القسم بنجاح",
    });
  };

  const handleDeleteCategory = (categoryId: string) => {
    setStoreData(prev => ({
      ...prev,
      categories: prev.categories.filter(cat => cat.id !== categoryId)
    }));
    
    toast({
      title: "تم حذف القسم",
      description: "تم حذف القسم وجميع منتجاته",
      variant: "destructive",
    });
  };

  // Banner Management Functions
  const handleAddBanner = () => {
    const newBanner: Banner = {
      id: `banner-${Date.now()}`,
      title: 'بانر جديد',
      subtitle: 'وصف البانر الجديد',
      image: 'https://via.placeholder.com/800x400?text=بانر+جديد',
      link: '',
      isActive: true
    };

    setStoreData(prev => ({
      ...prev,
      banners: [...prev.banners, newBanner]
    }));

    setCurrentBanner(newBanner);
    setIsEditingBanner(true);
    
    toast({
      title: "تم إضافة بانر جديد",
      description: "يمكنك الآن تعديل تفاصيل البانر",
    });
  };

  const handleEditBanner = (banner: Banner) => {
    setCurrentBanner(banner);
    setIsEditingBanner(true);
  };

  const handleUpdateBanner = (updatedBanner: Banner) => {
    const newStoreData = {
      ...storeData,
      banners: storeData.banners.map(banner =>
        banner.id === updatedBanner.id ? updatedBanner : banner
      )
    };
    
    setStoreData(newStoreData);
    saveStoreData(newStoreData); // حفظ تلقائي
    setIsEditingBanner(false);
    setCurrentBanner(null);
    
    toast({
      title: "تم تحديث البانر",
      description: "تم حفظ تعديلات البانر بنجاح",
    });
  };

  const handleDeleteBanner = (bannerId: string) => {
    setStoreData(prev => ({
      ...prev,
      banners: prev.banners.filter(banner => banner.id !== bannerId)
    }));
    
    toast({
      title: "تم حذف البانر",
      description: "تم حذف البانر من القائمة",
      variant: "destructive",
    });
  };

  // Account Management Functions for PUBG Accounts
  const handleAddAccount = () => {
    let pubgCategory = storeData.categories.find(cat => cat.id === 'pubg-accounts');
    
    // إنشاء قسم حسابات ببجي إذا لم يكن موجوداً
    if (!pubgCategory) {
      pubgCategory = {
        id: 'pubg-accounts',
        name: 'بيع حسابات ببجي💗',
        description: 'حسابات ببجي مميزة بمستويات عالية وسكنات نادرة',
        icon: '💗',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
        color: 'from-yellow-500 to-orange-600',
        products: []
      };

      // إضافة القسم إلى قائمة الأقسام
      setStoreData(prev => ({
        ...prev,
        categories: [...prev.categories, pubgCategory!]
      }));

      toast({
        title: "تم إنشاء القسم",
        description: "تم إنشاء قسم حسابات ببجي بنجاح",
      });
    }

    const newAccount: Product = {
      id: `temp-account-${Date.now()}`,
      name: 'حساب ببجي جديد',
      description: 'وصف الحساب الجديد - أضف التفاصيل والوسائط',
      price: 50,
      image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=300',
      category: 'pubg-accounts',
      inStock: true,
      isNew: true,
      isFeatured: false,
      videos: [],
      mediaGallery: []
    };

    setCurrentAccount(newAccount);
    setIsEditingAccount(true);
    
    toast({
      title: "إضافة حساب جديد",
      description: "أضف الفيديوهات والصور، كل واحد سيظهر كمنتج منفصل",
    });
  };

  const handleEditAccount = (account: Product) => {
    setCurrentAccount(account);
    setIsEditingAccount(true);
  };

  const handleUpdateAccount = (updatedAccount: Product) => {
    // التأكد من وجود قسم حسابات ببجي
    let currentCategories = [...storeData.categories];
    let pubgCategoryIndex = currentCategories.findIndex(cat => cat.id === 'pubg-accounts');
    
    if (pubgCategoryIndex === -1) {
      // إنشاء القسم إذا لم يكن موجوداً
      const newPubgCategory = {
        id: 'pubg-accounts',
        name: 'بيع حسابات ببجي💗',
        description: 'حسابات ببجي مميزة بمستويات عالية وسكنات نادرة',
        icon: '💗',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
        color: 'from-yellow-500 to-orange-600',
        products: []
      };
      currentCategories.push(newPubgCategory);
      pubgCategoryIndex = currentCategories.length - 1;
    }

    // حذف أي منتجات مؤقتة قديمة
    if (updatedAccount.id.startsWith('temp-account-')) {
      currentCategories[pubgCategoryIndex].products = currentCategories[pubgCategoryIndex].products.filter(
        p => !p.id.startsWith('temp-account-')
      );
    }

    // إنشاء منتجات منفصلة لكل فيديو وصورة
    const newProducts: Product[] = [];

    // إضافة فيديوهات كمنتجات منفصلة
    updatedAccount.videos?.forEach((video, index) => {
      newProducts.push({
        id: `video-${Date.now()}-${index}`,
        name: `${updatedAccount.name} - فيديو ${index + 1}`,
        description: updatedAccount.description,
        price: updatedAccount.price,
        originalPrice: updatedAccount.originalPrice,
        image: video, // استخدام الفيديو كصورة مصغرة
        category: 'pubg-accounts',
        inStock: updatedAccount.inStock,
        isNew: updatedAccount.isNew,
        isFeatured: updatedAccount.isFeatured,
        videos: [video], // فيديو واحد فقط
        mediaType: 'video'
      });
    });

    // إضافة صور كمنتجات منفصلة
    updatedAccount.mediaGallery?.forEach((image, index) => {
      newProducts.push({
        id: `image-${Date.now()}-${index}`,
        name: `${updatedAccount.name} - صورة ${index + 1}`,
        description: updatedAccount.description,
        price: updatedAccount.price,
        originalPrice: updatedAccount.originalPrice,
        image: image,
        category: 'pubg-accounts',
        inStock: updatedAccount.inStock,
        isNew: updatedAccount.isNew,
        isFeatured: updatedAccount.isFeatured,
        mediaGallery: [image], // صورة واحدة فقط
        mediaType: 'image'
      });
    });

    // إضافة المنتجات الجديدة للقسم
    currentCategories[pubgCategoryIndex].products.push(...newProducts);

    // حفظ البيانات المحدثة
    const newStoreData = {
      ...storeData,
      categories: currentCategories
    };
    
    setStoreData(newStoreData);
    saveStoreData(newStoreData);
    setIsEditingAccount(false);
    setCurrentAccount(null);
    
    toast({
      title: "تم إضافة المحتوى",
      description: `تم إضافة ${newProducts.length} منتج جديد للقسم`,
    });
  };

  const handleDeleteAccount = (accountId: string) => {
    setStoreData(prev => ({
      ...prev,
      categories: prev.categories.map(cat =>
        cat.id === 'pubg-accounts'
          ? { ...cat, products: cat.products.filter(p => p.id !== accountId) }
          : cat
      )
    }));
    
    toast({
      title: "تم حذف الحساب",
      description: "تم حذف الحساب من القائمة",
      variant: "destructive",
    });
  };

  // Settings Update Function
  const handleUpdateSettings = (newSettings: StoreSettings) => {
    const newStoreData = {
      ...storeData,
      settings: newSettings
    };
    
    setStoreData(newStoreData);
    saveStoreData(newStoreData); // حفظ تلقائي
    
    toast({
      title: "تم تحديث الإعدادات",
      description: "تم حفظ إعدادات المتجر بنجاح",
    });
  };

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>, callback: (url: string) => void) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        callback(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-dark flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 gradient-primary rounded-full flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              <Lock className="w-8 h-8" />
            </div>
            <CardTitle className="heading-ar text-2xl">لوحة التحكم</CardTitle>
            <p className="text-muted-foreground">أدخل كلمة المرور للوصول</p>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="password">كلمة المرور</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
                placeholder="أدخل كلمة المرور"
              />
            </div>
            <Button onClick={handleLogin} className="w-full gradient-primary">
              تسجيل الدخول
            </Button>
            <Button 
              variant="outline" 
              onClick={() => navigate('/')}
              className="w-full"
            >
              العودة للمتجر
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header isAdmin />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="heading-ar text-3xl font-bold">لوحة تحكم TOM STORE</h1>
          <Button onClick={handleSaveData} className="gradient-primary">
            حفظ التغييرات
          </Button>
        </div>

        <Tabs defaultValue="products" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="products">المنتجات</TabsTrigger>
            <TabsTrigger value="accounts">حسابات ببجي</TabsTrigger>
            <TabsTrigger value="categories">الأقسام</TabsTrigger>
            <TabsTrigger value="banners">البانرات</TabsTrigger>
            <TabsTrigger value="settings">الإعدادات</TabsTrigger>
          </TabsList>

          <TabsContent value="products" className="space-y-6">
            {storeData.categories.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <div className="flex justify-between items-center">
                    <CardTitle className="flex items-center">
                      <span className="text-2xl ml-2">{category.icon}</span>
                      {category.name}
                    </CardTitle>
                    <Button
                      onClick={() => handleAddProduct(category.id)}
                      size="sm"
                      className="gradient-primary"
                    >
                      <Plus className="w-4 h-4 ml-1" />
                      إضافة منتج
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {category.products.map((product) => (
                      <div key={product.id} className="gaming-card">
                        <div className="relative mb-3">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <div className="absolute top-2 left-2 flex gap-1">
                            {product.isNew && <Badge className="bg-success">جديد</Badge>}
                            {product.isFeatured && <Badge className="bg-warning">مميز</Badge>}
                            {!product.inStock && <Badge variant="destructive">نفد</Badge>}
                          </div>
                        </div>
                        
                        <h4 className="font-bold mb-1">{product.name}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{product.description}</p>
                        <div className="flex items-center justify-between mb-3">
                          <span className="price-tag">{product.price} ر.س</span>
                          {product.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {product.originalPrice} ر.س
                            </span>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditProduct(product)}
                            className="flex-1"
                          >
                            <Edit className="w-3 h-3 ml-1" />
                            تعديل
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteProduct(product.id, category.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </TabsContent>

          <TabsContent value="accounts" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center">
                    <Gamepad2 className="w-6 h-6 ml-2" />
                    إدارة حسابات ببجي
                  </CardTitle>
                  <Button
                    onClick={handleAddAccount}
                    className="gradient-primary"
                  >
                    <Plus className="w-4 h-4 ml-1" />
                    إضافة حساب جديد
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {(() => {
                    const pubgCategory = storeData.categories.find(cat => cat.id === 'pubg-accounts');
                    const accounts = pubgCategory?.products || [];
                    
                    if (accounts.length === 0) {
                      return (
                        <div className="col-span-full text-center py-8 text-muted-foreground">
                          لا توجد حسابات ببجي. اضغط على "إضافة حساب جديد" لإضافة أول حساب.
                        </div>
                      );
                    }
                    
                    return accounts.map((account) => (
                      <div key={account.id} className="gaming-card">
                        <div className="relative mb-3">
                          <img
                            src={account.image}
                            alt={account.name}
                            className="w-full h-32 object-cover rounded-lg"
                          />
                          <div className="absolute top-2 left-2 flex gap-1">
                            {account.isNew && <Badge className="bg-success">جديد</Badge>}
                            {account.isFeatured && <Badge className="bg-warning">مميز</Badge>}
                            {!account.inStock && <Badge variant="destructive">مباع</Badge>}
                          </div>
                        </div>
                        
                        <h4 className="font-bold mb-1">{account.name}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{account.description}</p>
                        <div className="flex items-center justify-between mb-3">
                          <span className="price-tag">{account.price} ج</span>
                          {account.originalPrice && (
                            <span className="text-sm text-muted-foreground line-through">
                              {account.originalPrice} ج
                            </span>
                          )}
                        </div>
                        
                        {/* Media Info */}
                        <div className="flex gap-2 mb-3 text-xs text-muted-foreground">
                          {account.videos && account.videos.length > 0 && (
                            <Badge variant="outline">{account.videos.length} فيديو</Badge>
                          )}
                          {account.mediaGallery && account.mediaGallery.length > 0 && (
                            <Badge variant="outline">{account.mediaGallery.length} صورة</Badge>
                          )}
                        </div>
                        
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditAccount(account)}
                            className="flex-1"
                          >
                            <Edit className="w-3 h-3 ml-1" />
                            تعديل
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteAccount(account.id)}
                          >
                            <Trash2 className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                    ));
                  })()}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="categories" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center">
                    <ShoppingCart className="w-6 h-6 ml-2" />
                    إدارة الأقسام
                  </CardTitle>
                  <Button onClick={handleAddCategory} className="gradient-primary">
                    <Plus className="w-4 h-4 ml-1" />
                    إضافة قسم جديد
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {storeData.categories.map((category) => (
                    <div key={category.id} className="gaming-card">
                      <div className="relative mb-4">
                        <img
                          src={category.image}
                          alt={category.name}
                          className="w-full h-32 object-cover rounded-lg"
                        />
                        <div 
                          className="absolute inset-0 rounded-lg opacity-20"
                          style={{ backgroundColor: category.color }}
                        />
                      </div>
                      
                      <div className="text-center mb-3">
                        <span className="text-3xl mb-2 block">{category.icon}</span>
                        <h3 className="font-bold text-lg mb-1">{category.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{category.description}</p>
                        <Badge variant="secondary">{category.products.length} منتج</Badge>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditCategory(category)}
                          className="flex-1"
                        >
                          <Edit className="w-3 h-3 ml-1" />
                          تعديل
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteCategory(category.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="banners" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <CardTitle className="flex items-center">
                    <ImageIcon className="w-6 h-6 ml-2" />
                    إدارة البانرات
                  </CardTitle>
                  <Button onClick={handleAddBanner} className="gradient-primary">
                    <Plus className="w-4 h-4 ml-1" />
                    إضافة بانر جديد
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {storeData.banners.map((banner) => (
                    <div key={banner.id} className="gaming-card">
                      <div className="relative mb-4">
                        <img
                          src={banner.image}
                          alt={banner.title}
                          className="w-full h-40 object-cover rounded-lg"
                        />
                        <div className="absolute top-2 right-2">
                          <Badge variant={banner.isActive ? "default" : "secondary"}>
                            {banner.isActive ? "نشط" : "غير نشط"}
                          </Badge>
                        </div>
                      </div>
                      
                      <div className="mb-3">
                        <h3 className="font-bold text-lg mb-1">{banner.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{banner.subtitle}</p>
                        {banner.link && (
                          <p className="text-xs text-primary">🔗 {banner.link}</p>
                        )}
                      </div>
                      
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditBanner(banner)}
                          className="flex-1"
                        >
                          <Edit className="w-3 h-3 ml-1" />
                          تعديل
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDeleteBanner(banner.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="settings">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Settings className="w-6 h-6 ml-2" />
                  إعدادات المتجر
                </CardTitle>
              </CardHeader>
              <CardContent>
                <StoreSettingsForm 
                  settings={storeData.settings}
                  onSave={handleUpdateSettings}
                />
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

          {/* Edit Product Dialog */}
      <Dialog open={isEditingProduct} onOpenChange={setIsEditingProduct}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تعديل المنتج</DialogTitle>
          </DialogHeader>
          {currentProduct && (
            <ProductEditForm
              product={currentProduct}
              onSave={handleUpdateProduct}
              onCancel={() => setIsEditingProduct(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Category Dialog */}
      <Dialog open={isEditingCategory} onOpenChange={setIsEditingCategory}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تعديل القسم</DialogTitle>
          </DialogHeader>
          {currentCategory && (
            <CategoryEditForm
              category={currentCategory}
              onSave={handleUpdateCategory}
              onCancel={() => setIsEditingCategory(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Banner Dialog */}
      <Dialog open={isEditingBanner} onOpenChange={setIsEditingBanner}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>تعديل البانر</DialogTitle>
          </DialogHeader>
          {currentBanner && (
            <BannerEditForm
              banner={currentBanner}
              onSave={handleUpdateBanner}
              onCancel={() => setIsEditingBanner(false)}
            />
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Account Dialog */}
      <Dialog open={isEditingAccount} onOpenChange={setIsEditingAccount}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle>تعديل حساب ببجي</DialogTitle>
          </DialogHeader>
          {currentAccount && (
            <AccountEditForm
              account={currentAccount}
              onSave={handleUpdateAccount}
              onCancel={() => setIsEditingAccount(false)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Product Edit Form Component
interface ProductEditFormProps {
  product: Product;
  onSave: (product: Product) => void;
  onCancel: () => void;
}

const ProductEditForm = ({ product, onSave, onCancel }: ProductEditFormProps) => {
  const [formData, setFormData] = useState(product);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">اسم المنتج</Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="أدخل اسم المنتج"
          />
        </div>
        <div>
          <Label htmlFor="price">السعر (ر.س)</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
            placeholder="0.00"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="originalPrice">السعر الأصلي (اختياري - للعروض)</Label>
        <Input
          id="originalPrice"
          type="number"
          step="0.01"
          min="0"
          value={formData.originalPrice || ''}
          onChange={(e) => setFormData(prev => ({ 
            ...prev, 
            originalPrice: e.target.value ? Number(e.target.value) : undefined 
          }))}
          placeholder="السعر قبل التخفيض"
        />
      </div>

      <div>
        <Label htmlFor="description">وصف المنتج</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="أدخل وصف تفصيلي للمنتج"
          rows={3}
        />
      </div>

      {/* Image Uploader */}
      <ImageUploader
        value={formData.image}
        onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
        label="صورة المنتج"
      />

      {/* Category Selection */}
      <div>
        <Label htmlFor="category">القسم</Label>
        <Select
          value={formData.category}
          onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
        >
          <SelectTrigger>
            <SelectValue placeholder="اختر القسم" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="pubg">🎮 شدات PUBG</SelectItem>
            <SelectItem value="efootball">⚽ كوينات eFootball</SelectItem>
            <SelectItem value="roblox">🎲 كوينات Roblox</SelectItem>
            <SelectItem value="social">📱 متابعين السوشيال ميديا</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Product Options */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted rounded-lg">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="inStock"
            checked={formData.inStock}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, inStock: checked }))}
          />
          <Label htmlFor="inStock" className="text-sm">متوفر</Label>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="isNew"
            checked={formData.isNew || false}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isNew: checked }))}
          />
          <Label htmlFor="isNew" className="text-sm">جديد</Label>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="isFeatured"
            checked={formData.isFeatured || false}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isFeatured: checked }))}
          />
          <Label htmlFor="isFeatured" className="text-sm">مميز</Label>
        </div>
      </div>

      <div className="flex justify-end space-x-2 space-x-reverse pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="w-4 h-4 ml-1" />
          إلغاء
        </Button>
        <Button type="submit" className="gradient-primary">
          <Save className="w-4 h-4 ml-1" />
          حفظ التغييرات
        </Button>
      </div>
    </form>
  );
};

// Category Edit Form Component
interface CategoryEditFormProps {
  category: Category;
  onSave: (category: Category) => void;
  onCancel: () => void;
}

const CategoryEditForm = ({ category, onSave, onCancel }: CategoryEditFormProps) => {
  const [formData, setFormData] = useState(category);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="categoryName">اسم القسم</Label>
          <Input
            id="categoryName"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="أدخل اسم القسم"
          />
        </div>
        <div>
          <Label htmlFor="categoryIcon">رمز القسم (إيموجي)</Label>
          <Input
            id="categoryIcon"
            value={formData.icon}
            onChange={(e) => setFormData(prev => ({ ...prev, icon: e.target.value }))}
            placeholder="🎮"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="categoryDescription">وصف القسم</Label>
        <Textarea
          id="categoryDescription"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="أدخل وصف تفصيلي للقسم"
          rows={3}
        />
      </div>

      <div>
        <Label htmlFor="categoryColor">لون القسم</Label>
        <Input
          id="categoryColor"
          type="color"
          value={formData.color}
          onChange={(e) => setFormData(prev => ({ ...prev, color: e.target.value }))}
        />
      </div>

      {/* Image Uploader */}
      <ImageUploader
        value={formData.image}
        onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
        label="صورة القسم"
      />

      <div className="flex justify-end space-x-2 space-x-reverse pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="w-4 h-4 ml-1" />
          إلغاء
        </Button>
        <Button type="submit" className="gradient-primary">
          <Save className="w-4 h-4 ml-1" />
          حفظ التغييرات
        </Button>
      </div>
    </form>
  );
};

// Banner Edit Form Component
interface BannerEditFormProps {
  banner: Banner;
  onSave: (banner: Banner) => void;
  onCancel: () => void;
}

const BannerEditForm = ({ banner, onSave, onCancel }: BannerEditFormProps) => {
  const [formData, setFormData] = useState(banner);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="bannerTitle">عنوان البانر</Label>
          <Input
            id="bannerTitle"
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="أدخل عنوان البانر"
          />
        </div>
        <div>
          <Label htmlFor="bannerSubtitle">العنوان الفرعي</Label>
          <Input
            id="bannerSubtitle"
            value={formData.subtitle}
            onChange={(e) => setFormData(prev => ({ ...prev, subtitle: e.target.value }))}
            placeholder="أدخل العنوان الفرعي"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="bannerLink">رابط البانر (اختياري)</Label>
        <Input
          id="bannerLink"
          value={formData.link || ''}
          onChange={(e) => setFormData(prev => ({ ...prev, link: e.target.value }))}
          placeholder="https://example.com"
        />
      </div>

      {/* Image Uploader */}
      <ImageUploader
        value={formData.image}
        onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
        label="صورة البانر"
      />

      <div className="flex items-center space-x-2 space-x-reverse p-4 bg-muted rounded-lg">
        <Switch
          id="bannerActive"
          checked={formData.isActive}
          onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
        />
        <Label htmlFor="bannerActive">البانر نشط</Label>
      </div>

      <div className="flex justify-end space-x-2 space-x-reverse pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="w-4 h-4 ml-1" />
          إلغاء
        </Button>
        <Button type="submit" className="gradient-primary">
          <Save className="w-4 h-4 ml-1" />
          حفظ التغييرات
        </Button>
      </div>
    </form>
  );
};

// Account Edit Form Component for PUBG Accounts
interface AccountEditFormProps {
  account: Product;
  onSave: (account: Product) => void;
  onCancel: () => void;
}

const AccountEditForm = ({ account, onSave, onCancel }: AccountEditFormProps) => {
  const [formData, setFormData] = useState(account);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 max-h-[70vh] overflow-y-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="accountName">اسم الحساب</Label>
          <Input
            id="accountName"
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
            placeholder="أدخل اسم الحساب"
          />
        </div>
        <div>
          <Label htmlFor="accountPrice">السعر (ج)</Label>
          <Input
            id="accountPrice"
            type="number"
            step="0.01"
            min="0"
            value={formData.price}
            onChange={(e) => setFormData(prev => ({ ...prev, price: Number(e.target.value) }))}
            placeholder="0.00"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="accountOriginalPrice">السعر الأصلي (اختياري - للعروض)</Label>
        <Input
          id="accountOriginalPrice"
          type="number"
          step="0.01"
          min="0"
          value={formData.originalPrice || ''}
          onChange={(e) => setFormData(prev => ({ 
            ...prev, 
            originalPrice: e.target.value ? Number(e.target.value) : undefined 
          }))}
          placeholder="السعر قبل التخفيض"
        />
      </div>

      <div>
        <Label htmlFor="accountDescription">وصف الحساب</Label>
        <Textarea
          id="accountDescription"
          value={formData.description}
          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
          placeholder="أدخل وصف تفصيلي للحساب (المستوى، الأسلحة، الإنجازات، إلخ)"
          rows={4}
        />
      </div>

      {/* Main Image Uploader */}
      <ImageUploader
        value={formData.image}
        onChange={(url) => setFormData(prev => ({ ...prev, image: url }))}
        label="الصورة الرئيسية للحساب"
      />

      {/* Video Uploader */}
      <VideoUploader
        value={formData.videos || []}
        onChange={(videos) => setFormData(prev => ({ ...prev, videos }))}
        label="فيديوهات الحساب"
      />

      {/* Media Gallery Uploader */}
      <MediaGalleryUploader
        value={formData.mediaGallery || []}
        onChange={(images) => setFormData(prev => ({ ...prev, mediaGallery: images }))}
        label="معرض صور الحساب"
      />

      {/* Account Options */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-muted rounded-lg">
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="accountInStock"
            checked={formData.inStock}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, inStock: checked }))}
          />
          <Label htmlFor="accountInStock" className="text-sm">متوفر</Label>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="accountIsNew"
            checked={formData.isNew || false}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isNew: checked }))}
          />
          <Label htmlFor="accountIsNew" className="text-sm">جديد</Label>
        </div>
        <div className="flex items-center space-x-2 space-x-reverse">
          <Switch
            id="accountIsFeatured"
            checked={formData.isFeatured || false}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isFeatured: checked }))}
          />
          <Label htmlFor="accountIsFeatured" className="text-sm">مميز</Label>
        </div>
      </div>

      <div className="flex justify-end space-x-2 space-x-reverse pt-4 border-t">
        <Button type="button" variant="outline" onClick={onCancel}>
          <X className="w-4 h-4 ml-1" />
          إلغاء
        </Button>
        <Button type="submit" className="gradient-primary">
          <Save className="w-4 h-4 ml-1" />
          حفظ التغييرات
        </Button>
      </div>
    </form>
  );
};

// Store Settings Form Component
interface StoreSettingsFormProps {
  settings: StoreSettings;
  onSave: (settings: StoreSettings) => void;
}

const StoreSettingsForm = ({ settings, onSave }: StoreSettingsFormProps) => {
  const [formData, setFormData] = useState(settings);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleContactInfoChange = (field: keyof typeof settings.contactInfo, value: string) => {
    setFormData(prev => ({
      ...prev,
      contactInfo: {
        ...prev.contactInfo,
        [field]: value
      }
    }));
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="storeName">اسم المتجر</Label>
          <Input
            id="storeName"
            value={formData.storeName}
            onChange={(e) => setFormData(prev => ({ ...prev, storeName: e.target.value }))}
            placeholder="أدخل اسم المتجر"
          />
        </div>
        <div>
          <Label htmlFor="logoUrl">رابط اللوجو</Label>
          <Input
            id="logoUrl"
            value={formData.logoUrl}
            onChange={(e) => setFormData(prev => ({ ...prev, logoUrl: e.target.value }))}
            placeholder="رابط صورة اللوجو"
          />
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">معلومات الاتصال</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="whatsapp">رقم الواتساب</Label>
            <Input
              id="whatsapp"
              value={formData.contactInfo.whatsapp}
              onChange={(e) => handleContactInfoChange('whatsapp', e.target.value)}
              placeholder="01234567890"
            />
          </div>
          <div>
            <Label htmlFor="telegram">تليجرام</Label>
            <Input
              id="telegram"
              value={formData.contactInfo.telegram}
              onChange={(e) => handleContactInfoChange('telegram', e.target.value)}
              placeholder="@username"
            />
          </div>
          <div>
            <Label htmlFor="instagram">إنستجرام</Label>
            <Input
              id="instagram"
              value={formData.contactInfo.instagram}
              onChange={(e) => handleContactInfoChange('instagram', e.target.value)}
              placeholder="@username"
            />
          </div>
          <div>
            <Label htmlFor="email">الإيميل</Label>
            <Input
              id="email"
              type="email"
              value={formData.contactInfo.email}
              onChange={(e) => handleContactInfoChange('email', e.target.value)}
              placeholder="info@example.com"
            />
          </div>
          <div>
            <Label htmlFor="vodafoneCash">فودافون كاش</Label>
            <Input
              id="vodafoneCash"
              value={formData.contactInfo.vodafoneCash || ''}
              onChange={(e) => handleContactInfoChange('vodafoneCash', e.target.value)}
              placeholder="01234567890"
            />
          </div>
        </div>
      </div>

      <div>
        <Label htmlFor="deliveryInfo">معلومات التوصيل</Label>
        <Textarea
          id="deliveryInfo"
          value={formData.deliveryInfo}
          onChange={(e) => setFormData(prev => ({ ...prev, deliveryInfo: e.target.value }))}
          placeholder="أدخل معلومات التوصيل"
          rows={3}
        />
      </div>

      <div className="flex justify-end pt-4 border-t">
        <Button type="submit" className="gradient-primary">
          <Save className="w-4 h-4 ml-1" />
          حفظ الإعدادات
        </Button>
      </div>
    </form>
  );
};

export default Admin;