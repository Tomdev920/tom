import { Product } from '@/types/store';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ShoppingCart, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

const ProductCard = ({ product, onAddToCart }: ProductCardProps) => {
  const navigate = useNavigate();
  return (
    <div className="product-card group">
      {/* Product Image */}
      <div className="relative overflow-hidden rounded-lg mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
        />
        
        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-success text-success-foreground">جديد</Badge>
          )}
          {product.isFeatured && (
            <Badge className="bg-warning text-warning-foreground">
              <Star className="w-3 h-3 ml-1" />
              مميز
            </Badge>
          )}
          {!product.inStock && (
            <Badge variant="destructive">نفد المخزون</Badge>
          )}
        </div>

        {/* Discount Badge */}
        {product.originalPrice && (
          <div className="absolute top-3 left-3">
            <div className="bg-destructive text-destructive-foreground px-2 py-1 rounded-md text-sm font-bold">
              {Math.round((1 - product.price / product.originalPrice) * 100)}%-
            </div>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="space-y-3">
        <h3 className="heading-ar text-lg font-bold text-foreground group-hover:text-primary transition-colors">
          {product.name}
        </h3>
        
        <p className="text-ar text-muted-foreground text-sm line-clamp-2">
          {product.description}
        </p>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="price-tag text-lg">
              {product.price} ج
            </span>
            {product.originalPrice && (
              <span className="text-muted-foreground text-sm line-through">
                {product.originalPrice} ج
              </span>
            )}
          </div>
        </div>

        {/* Order Buttons */}
        <div className="flex gap-2">
          <Button
            className="flex-1 gradient-primary text-white font-bold hover:scale-105 transition-transform"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              navigate('/payment', { 
                state: { 
                  productName: product.name, 
                  price: product.price 
                } 
              });
            }}
            disabled={!product.inStock}
            type="button"
          >
            <ShoppingCart className="w-4 h-4 ml-2" />
            {product.inStock ? 'اطلب الآن' : 'نفد المخزون'}
          </Button>
          {product.inStock && (
            <Button 
              className="px-4 bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300"
              onClick={() => window.open(`https://wa.me/201065290347?text=أريد طلب: ${product.name} - السعر: ${product.price} ج`, '_blank')}
              title="تواصل معنا"
              style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.8)' }}
            >
              تواصل معنا
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;