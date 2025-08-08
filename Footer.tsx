import { MessageCircle, Send, Instagram, Mail, MapPin, Clock } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const contactInfo = [
    { icon: MessageCircle, label: 'واتساب', value: '+966xxxxxxxxx', color: 'text-green-500' },
    { icon: Send, label: 'تليجرام', value: '@tomstore', color: 'text-blue-500' },
    { icon: Instagram, label: 'إنستجرام', value: '@tomstore', color: 'text-pink-500' },
    { icon: Mail, label: 'البريد الإلكتروني', value: 'info@tomstore.com', color: 'text-gray-500' }
  ];

  const quickLinks = [
    { name: 'الرئيسية', href: '/' },
    { name: 'شدات PUBG', href: '#pubg' },
    { name: 'eFootball', href: '#efootball' },
    { name: 'Roblox', href: '#roblox' },
    { name: 'متابعين', href: '#social' },
    { name: 'سياسة الخصوصية', href: '#privacy' },
    { name: 'شروط الاستخدام', href: '#terms' },
    { name: 'الأسئلة الشائعة', href: '#faq' }
  ];

  return (
    <footer className="gradient-dark text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Store Info */}
          <div className="space-y-4">
            <div className="flex items-center">
              <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-2xl animate-pulse-glow">
                T
              </div>
              <span className="mr-3 text-2xl font-bold heading-ar">
                TOM STORE
              </span>
            </div>
            <p className="text-ar text-gray-300 leading-relaxed">
              أكبر متجر إلكتروني متخصص في شدات الألعاب ومتابعين وسائل التواصل الاجتماعي. 
              نقدم خدمات عالية الجودة بأسعار مناسبة وتسليم فوري.
            </p>
            <div className="flex items-center text-gray-300">
              <Clock className="w-4 h-4 ml-2" />
              <span className="text-sm">متاح 24/7</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="heading-ar text-xl font-bold mb-4">روابط سريعة</h3>
            <div className="grid grid-cols-2 gap-2">
              {quickLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="text-gray-300 hover:text-yellow-400 transition-colors duration-200 text-sm"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="heading-ar text-xl font-bold mb-4">تواصل معنا</h3>
            <div className="space-y-3">
              {contactInfo.map((contact, index) => (
                <div key={index} className="flex items-center">
                  <contact.icon className={`w-5 h-5 ml-3 ${contact.color}`} />
                  <div>
                    <div className="text-sm text-gray-400">{contact.label}</div>
                    <div className="text-white">{contact.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <h3 className="heading-ar text-xl font-bold mb-4">مميزاتنا</h3>
            <div className="space-y-3">
              <div className="flex items-center">
                <div className="w-2 h-2 bg-green-500 rounded-full ml-3"></div>
                <span className="text-gray-300">تسليم فوري خلال 5-10 دقائق</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-blue-500 rounded-full ml-3"></div>
                <span className="text-gray-300">ضمان استرداد المال</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-purple-500 rounded-full ml-3"></div>
                <span className="text-gray-300">دعم فني متاح 24/7</span>
              </div>
              <div className="flex items-center">
                <div className="w-2 h-2 bg-yellow-500 rounded-full ml-3"></div>
                <span className="text-gray-300">أفضل الأسعار في السوق</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © {currentYear} TOM STORE. جميع الحقوق محفوظة.
            </p>
            <div className="flex items-center mt-4 md:mt-0">
              <span className="text-gray-400 text-sm">مصمم بحب في السعودية</span>
              <span className="text-red-500 mx-2">❤️</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;