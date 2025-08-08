import { Product } from '@/types/store';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Star, Play, Image as ImageIcon, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';

interface AccountCardProps {
  product: Product;
}

const AccountCard = ({ product }: AccountCardProps) => {
  const [selectedMedia, setSelectedMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'video' | 'image'>('image');

  const openMedia = (url: string, type: 'video' | 'image') => {
    setSelectedMedia(url);
    setMediaType(type);
  };

  const handlePurchase = () => {
    const message = `أريد شراء الحساب: ${product.name} - السعر: ${product.price} ج`;
    window.open(`https://wa.me/201065290347?text=${encodeURIComponent(message)}`, '_blank');
  };

  return (
    <div className="account-card group">
      {/* Main Product Image */}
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
            <Badge variant="destructive">مباع</Badge>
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

        {/* Media Gallery */}
        {(product.videos || product.mediaGallery) && (
          <div className="space-y-3">
            {/* Videos */}
            {product.videos && product.videos.length > 0 && (
              <div>
                <h4 className="text-ar font-bold text-sm mb-2 flex items-center gap-1">
                  <Play className="w-4 h-4" />
                  فيديوهات الحساب
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {product.videos.map((video, index) => (
                    <div
                      key={index}
                      className="relative cursor-pointer rounded-lg overflow-hidden group/video"
                      onClick={() => openMedia(video, 'video')}
                    >
                      <video
                        src={video}
                        className="w-full h-20 object-cover"
                        muted
                      />
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover/video:bg-black/30 transition-colors">
                        <Play className="w-6 h-6 text-white" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Image Gallery */}
            {product.mediaGallery && product.mediaGallery.length > 0 && (
              <div>
                <h4 className="text-ar font-bold text-sm mb-2 flex items-center gap-1">
                  <ImageIcon className="w-4 h-4" />
                  صور الحساب
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  {product.mediaGallery.slice(0, 6).map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`صورة ${index + 1}`}
                      className="w-full h-16 object-cover rounded cursor-pointer hover:opacity-75 transition-opacity"
                      onClick={() => openMedia(image, 'image')}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Purchase Button */}
        <Button
          className="w-full gradient-primary text-white font-bold hover:scale-105 transition-transform"
          onClick={handlePurchase}
          disabled={!product.inStock}
        >
          <ShoppingCart className="w-4 h-4 ml-2" />
          {product.inStock ? 'شراء الحساب' : 'مباع'}
        </Button>
      </div>

      {/* Media Viewer Dialog */}
      <Dialog open={!!selectedMedia} onOpenChange={() => setSelectedMedia(null)}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="heading-ar">{product.name}</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center">
            {selectedMedia && (
              mediaType === 'video' ? (
                <video
                  src={selectedMedia}
                  controls
                  className="max-w-full max-h-[70vh] rounded-lg"
                  autoPlay
                />
              ) : (
                <img
                  src={selectedMedia}
                  alt="عرض الوسائط"
                  className="max-w-full max-h-[70vh] rounded-lg object-contain"
                />
              )
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AccountCard;