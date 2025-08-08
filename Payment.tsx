import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import ImageUploader from '@/components/ImageUploader';
import { toast } from '@/hooks/use-toast';
import { ArrowRight, CreditCard, Smartphone, Copy, Check } from 'lucide-react';

interface PaymentData {
  productName: string;
  price: number;
}

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const paymentData = location.state as PaymentData;
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    phone: '',
    email: '',
    notes: '',
    playerId: '',
    playerName: '',
    accountName: '',
    accountLink: ''
  });
  
  const [paymentProof, setPaymentProof] = useState<string>('');
  const [copied, setCopied] = useState(false);

  // التأكد من أن الصفحة تبدأ من الأعلى
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // إذا لم توجد بيانات، اعرض نموذج فارغ للطلب المباشر
  const productData = paymentData || { productName: 'منتج مخصص', price: 0 };
  
  // تحديد نوع المنتج
  const getProductType = (productName: string) => {
    const name = productName.toLowerCase();
    if (name.includes('شدات') || name.includes('ببجي') || name.includes('pubg') || name.includes('uc')) return 'pubg';
    if (name.includes('بيس') || name.includes('pes')) return 'pes';
    if (name.includes('روبلكس') || name.includes('roblox')) return 'roblox';
    if (name.includes('متابعين') || name.includes('انستغرام') || name.includes('instagram') || name.includes('إنستغرام')) return 'instagram';
    return 'general';
  };
  
  const productType = getProductType(productData.productName);
  
  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText('01065290347');
      setCopied(true);
      toast({
        title: "تم النسخ!",
        description: "تم نسخ رقم فودافون كاش"
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast({
        title: "خطأ في النسخ",
        description: "لم يتم نسخ الرقم، يرجى نسخه يدوياً",
        variant: "destructive"
      });
    }
  };

  const handleSubmit = () => {
    // التحقق من الحقول المطلوبة حسب نوع المنتج
    if (productType === 'pubg' && (!customerInfo.playerId || !customerInfo.playerName)) {
      toast({
        title: "معلومات ناقصة",
        description: "يرجى ملء جميع الحقول المطلوبة لببجي",
        variant: "destructive"
      });
      return;
    }
    
    if (productType === 'instagram' && (!customerInfo.accountName || !customerInfo.accountLink)) {
      toast({
        title: "معلومات ناقصة", 
        description: "يرجى ملء جميع الحقول المطلوبة للانستغرام",
        variant: "destructive"
      });
      return;
    }

    let orderDetails = `
🛒 *طلب جديد من TOM STORE*

📦 *المنتج:* ${productData.productName}
💰 *السعر:* ${productData.price} ج`;

    // إضافة البيانات الخاصة حسب نوع المنتج
    if (productType === 'pubg') {
      orderDetails += `

🎮 *بيانات اللاعب:*
• معرف اللاعب: ${customerInfo.playerId}
• اسم اللاعب: ${customerInfo.playerName}`;
    } else if (productType === 'instagram') {
      orderDetails += `

📱 *بيانات الحساب:*
• اسم الحساب: ${customerInfo.accountName}
• رابط الحساب: ${customerInfo.accountLink}`;
    }

    if (customerInfo.notes) {
      orderDetails += `

📝 *ملاحظات:*
${customerInfo.notes}`;
    }

    if (paymentProof) {
      orderDetails += `

✅ *تم إرفاق إثبات الدفع*`;
    }

    window.open(`https://wa.me/201065290347?text=${encodeURIComponent(orderDetails)}`, '_blank');
    
    toast({
      title: "تم إرسال الطلب",
      description: "سيتم التواصل معك قريباً لتأكيد الطلب"
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 p-4">
      <div className="max-w-lg mx-auto pt-8">
        {/* Header */}
        <div className="text-center mb-6">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/')}
              className="text-gray-400 hover:text-white"
            >
              <ArrowRight className="w-4 h-4" />
            </Button>
            <div className="bg-yellow-500 text-black px-3 py-1 rounded-full text-sm font-bold">
              {productType === 'pubg' && 'PUBG Store UC'}
              {productType === 'instagram' && 'TOM STORE'}
              {productType === 'pes' && 'PES Store'}
              {productType === 'roblox' && 'Roblox Store'}
              {productType === 'general' && 'TOM STORE'}
            </div>
          </div>
          <h1 className="heading-ar text-2xl font-bold text-white mb-2">
            {productType === 'pubg' && 'طلب شحن UC'}
            {productType === 'instagram' && 'طلب متابعين انستغرام'}
            {productType === 'pes' && 'طلب شحن بيس'}
            {productType === 'roblox' && 'طلب شحن روبلكس'}
            {productType === 'general' && 'طلب جديد'}
          </h1>
          <p className="text-ar text-gray-400 text-sm">
            املأ البيانات أدناه وسنواصل معك فوراً عبر واتساب
          </p>
        </div>

        {/* Main Form */}
        <div className="space-y-4">
          {/* Order Details */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                i
              </div>
              <h3 className="text-white font-bold text-lg">تفاصيل الطلب</h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              يرجى ملء جميع الحقول بدقة لضمان سرعة المعالجة
            </p>
            
            <div className="bg-gray-700 rounded-lg p-3 mb-4">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="text-white font-bold">{productData.productName}</h4>
                  <p className="text-gray-400 text-sm">
                    {productType === 'pubg' && 'باقة شدات ببجي'}
                    {productType === 'pes' && 'باقة شحن بيس'}
                    {productType === 'roblox' && 'باقة شحن روبلكس'}
                    {productType === 'instagram' && 'باقة متابعين انستغرام'}
                    {productType === 'general' && 'المنتج المطلوب'}
                  </p>
                </div>
                <span className="text-yellow-400 font-bold text-lg">{productData.price} ج</span>
              </div>
            </div>
          </div>

          {/* Player Information for PUBG - في المقدمة */}
          {productType === 'pubg' && (
            <>
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-white font-bold">⭐</span>
                  <Label className="text-white font-bold">اسم اللاعب *</Label>
                </div>
                <Input
                  value={customerInfo.playerName}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, playerName: e.target.value }))}
                  placeholder="أدخل اسم اللاعب في PUBG"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  required
                />
              </div>

              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-white font-bold">⭐</span>
                  <Label className="text-white font-bold">Player ID *</Label>
                </div>
                <Input
                  value={customerInfo.playerId}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, playerId: e.target.value }))}
                  placeholder="أدخل الـ Player ID الخاص بك"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  required
                />
                <p className="text-gray-400 text-sm mt-2">
                  يُسجل الـ Player ID في إعدادات اللعبة
                </p>
              </div>
            </>
          )}

          {/* Instagram Fields - في المقدمة */}
          {productType === 'instagram' && (
            <>
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-white font-bold">⭐</span>
                  <Label className="text-white font-bold">يوزر الحساب (@username) *</Label>
                </div>
                <Input
                  value={customerInfo.accountName}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, accountName: e.target.value }))}
                  placeholder="أدخل يوزر الحساب مثل: @tomstore"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  required
                />
                <p className="text-gray-400 text-sm mt-2">
                  مثال: @tomstore أو tomstore (بدون @)
                </p>
              </div>
              
              <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-white font-bold">⭐</span>
                  <Label className="text-white font-bold">رابط الملف الشخصي *</Label>
                </div>
                <Input
                  value={customerInfo.accountLink}
                  onChange={(e) => setCustomerInfo(prev => ({ ...prev, accountLink: e.target.value }))}
                  placeholder="أدخل الرابط الكامل للملف الشخصي"
                  className="bg-gray-700 border-gray-600 text-white placeholder-gray-400"
                  required
                />
                <p className="text-gray-400 text-sm mt-2">
                  مثال: https://instagram.com/tomstore
                </p>
              </div>
            </>
          )}

          {/* Package Selection */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-white font-bold">⭐</span>
              <Label className="text-white font-bold">الباقة المطلوبة *</Label>
            </div>
            <div className="bg-gray-700 rounded-lg p-3">
              <div className="flex justify-between items-center">
                <span className="text-white">{productData.productName}</span>
                <span className="text-yellow-400 font-bold">{productData.price} ج</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-white font-bold">💳</span>
              <Label className="text-white font-bold">طريقة الدفع</Label>
            </div>
            <div className="bg-red-900/20 border border-red-500 rounded-lg p-3 mb-3">
              <h4 className="text-red-400 font-bold mb-2">⚠️ تعليمات الدفع المهمة</h4>
              <div className="text-white text-sm space-y-1">
                <p>1. احول المبلغ المطلوب على رقم فودافون كاش التالي:</p>
                <div className="flex items-center justify-between bg-gray-700 rounded p-2 my-2">
                  <span className="text-yellow-400 font-bold text-lg">01065290347</span>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={copyToClipboard}
                    className="border-gray-500 bg-gray-600 text-white hover:bg-gray-500"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied ? "تم النسخ" : "نسخ الرقم"}
                  </Button>
                </div>
                <p>2. التقط سكرين شوت (صورة) للعملية</p>
                <p>3. ارفع صورة إثبات الدفع أدناه</p>
                <p>4. اضغط "إرسال الطلب عبر واتساب"</p>
              </div>
            </div>
          </div>

          {/* Payment Proof */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-white font-bold">📷</span>
              <Label className="text-white font-bold">إثبات الدفع</Label>
            </div>
            <div className="bg-gray-700 rounded-lg p-4 border-2 border-dashed border-gray-500 text-center">
              {paymentProof ? (
                <div className="space-y-2">
                  <img src={paymentProof} alt="Payment proof" className="max-w-32 max-h-32 mx-auto rounded" />
                  <p className="text-green-400 text-sm">تم رفع الصورة بنجاح</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-gray-400 text-sm">No file chosen</p>
                  <Button
                    variant="outline"
                    className="border-gray-500 bg-gray-600 text-white hover:bg-gray-500"
                    onClick={() => document.getElementById('payment-upload')?.click()}
                  >
                    Choose File
                  </Button>
                </div>
              )}
              <ImageUploader
                onChange={setPaymentProof}
                value={paymentProof}
              />
            </div>
            <p className="text-gray-400 text-sm mt-2">
              ارفع صورة إثبات الدفع (اختياري - يمكن إرساله عبر واتساب لاحقاً)
            </p>
          </div>

          {/* Additional Notes */}
          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-white font-bold">📝</span>
              <Label className="text-white font-bold">ملاحظات إضافية</Label>
            </div>
            <Textarea
              value={customerInfo.notes}
              onChange={(e) => setCustomerInfo(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="أي ملاحظات أو طلبات خاصة..."
              className="bg-gray-700 border-gray-600 text-white placeholder-gray-400 resize-none"
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="space-y-3">
            <Button
              onClick={handleSubmit}
              className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-black font-bold py-4 text-lg rounded-lg transition-all duration-200 transform hover:scale-105"
              size="lg"
            >
              إرسال الطلب عبر واتساب
            </Button>
            
            <Button
              onClick={() => window.open(`https://wa.me/201065290347?text=أريد الاستفسار عن: ${productData.productName}`, '_blank')}
              className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 text-lg rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/40 hover:shadow-green-500/60"
              size="lg"
              style={{ 
                textShadow: '0 0 15px rgba(255, 255, 255, 0.9), 0 0 25px rgba(255, 255, 255, 0.6)',
                filter: 'brightness(1.1)'
              }}
            >
              💬 تواصل معنا مباشرة
            </Button>
          </div>
        </div>

        <div className="text-center mt-6 mb-8">
          <p className="text-gray-400 text-sm">
            سيتم فتح واتساب تلقائياً مع تفاصيل طلبك
          </p>
        </div>
      </div>
    </div>
  );
};

export default Payment;