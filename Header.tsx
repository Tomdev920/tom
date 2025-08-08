import { useState } from 'react';
import { Button } from './ui/button';
import { Menu, X, ShoppingCart, Settings } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeaderProps {
  isAdmin?: boolean;
}

const Header = ({ isAdmin = false }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = [
    { name: 'الرئيسية', href: '/' },
    { name: 'شدات PUBG', href: '#pubg' },
    { name: 'eFootball', href: '#efootball' },
    { name: 'Roblox', href: '#roblox' },
    { name: 'متابعين', href: '#social' },
    { name: 'تواصل معنا', href: '#contact' }
  ];

  return (
    <header className="bg-card/95 backdrop-blur-md border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-4 space-x-reverse">
            <div className="flex items-center">
              <div className="w-10 h-10 gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-xl animate-pulse-glow">
                T
              </div>
              <span className="mr-3 text-2xl font-bold heading-ar bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                TOM STORE
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8 space-x-reverse">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-foreground hover:text-primary transition-colors duration-200 font-medium"
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center space-x-4 space-x-reverse">
            {isAdmin ? (
              <Link to="/">
                <Button variant="outline" size="sm">
                  <ShoppingCart className="w-4 h-4 ml-2" />
                  المتجر
                </Button>
              </Link>
            ) : (
              <Link to="/admin">
                <Button variant="outline" size="sm">
                  <Settings className="w-4 h-4 ml-2" />
                  الإدارة
                </Button>
              </Link>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-md">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="block px-3 py-2 text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;