import { Button } from './ui/button';
import { Star, Zap, Shield, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HeroSection = () => {
  const navigate = useNavigate();
  const features = [
    { icon: Zap, text: 'تسليم فوري' },
    { icon: Shield, text: 'مضمون 100%' },
    { icon: Star, text: 'أفضل الأسعار' },
    { icon: Clock, text: 'دعم 24/7' }
  ];

  return (
    <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 gradient-dark opacity-90 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?w=1200&h=800&fit=crop" 
          alt="Gaming Background"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Floating Gaming Elements */}
      <div className="absolute inset-0 z-20 pointer-events-none">
        <div className="absolute top-20 left-10 text-6xl animate-float">🎮</div>
        <div className="absolute top-32 right-20 text-4xl animate-float" style={{animationDelay: '1s'}}>⚡</div>
        <div className="absolute bottom-32 left-20 text-5xl animate-float" style={{animationDelay: '2s'}}>🎯</div>
        <div className="absolute bottom-20 right-10 text-4xl animate-float" style={{animationDelay: '0.5s'}}>💎</div>
      </div>

      {/* Content */}
      <div className="relative z-30 text-center text-white px-4 max-w-4xl mx-auto">
        <h1 className="heading-ar text-6xl md:text-8xl font-black mb-6 animate-pulse-glow">
          <span className="bg-gradient-to-r from-yellow-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            TOM STORE
          </span>
        </h1>
        
        <p className="text-ar text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto leading-relaxed">
          أكبر متجر إلكتروني متخصص في شدات الألعاب ومتابعين وسائل التواصل الاجتماعي
        </p>

        <div className="flex flex-wrap justify-center gap-4 mb-10">
          {features.map((feature, index) => (
            <div key={index} className="flex items-center bg-white/10 backdrop-blur-md rounded-full px-4 py-2 border border-white/20">
              <feature.icon className="w-5 h-5 ml-2 text-yellow-400" />
              <span className="text-white font-medium">{feature.text}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button 
            size="lg" 
            className="gradient-primary text-white font-bold px-8 py-4 text-lg hover:scale-105 transition-transform glow-primary"
            onClick={() => {
              const element = document.getElementById('categories-section');
              element?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            🛒 تسوق الآن
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="bg-green-500 hover:bg-green-600 border-green-500 text-white hover:text-white font-bold px-8 py-4 text-lg shadow-lg shadow-green-500/40 hover:shadow-green-500/60 transition-all duration-300"
            onClick={() => window.open('https://wa.me/201065290347', '_blank')}
            style={{ 
              textShadow: '0 0 15px rgba(255, 255, 255, 0.9), 0 0 25px rgba(255, 255, 255, 0.6)',
              filter: 'brightness(1.1)'
            }}
          >
            💬 تواصل معنا مباشرة
          </Button>
        </div>
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 z-10">
        <div className="absolute w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse top-1/4 left-1/4"></div>
        <div className="absolute w-48 h-48 bg-pink-500/20 rounded-full blur-xl animate-pulse bottom-1/4 right-1/4" style={{animationDelay: '1s'}}></div>
        <div className="absolute w-24 h-24 bg-yellow-500/20 rounded-full blur-xl animate-pulse top-1/2 right-1/3" style={{animationDelay: '2s'}}></div>
      </div>
    </section>
  );
};

export default HeroSection;