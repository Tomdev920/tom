import { Product } from '@/types/store';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Play, ShoppingCart } from 'lucide-react';
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { useNavigate } from 'react-router-dom';

interface MediaCardProps {
  product: Product;
}

const MediaCard = ({ product }: MediaCardProps) => {
  const [isMediaOpen, setIsMediaOpen] = useState(false);
  const navigate = useNavigate();

  const handlePurchase = () => {
    const message = `أريد شراء: ${product.name} - السعر: ${product.price} ج`;
    window.open(`https://wa.me/201065290347?text=${encodeURIComponent(message)}`, '_blank');
  };

  const openMedia = () => {
    setIsMediaOpen(true);
  };

  return (
    <>
      <div className="media-card group bg-card border border-border rounded-xl p-4 transition-all duration-300 hover:shadow-xl hover:scale-105">
        {/* Media Preview */}
        <div className="relative overflow-hidden rounded-lg mb-4 cursor-pointer" onClick={openMedia}>
          {product.mediaType === 'video' && product.videos?.[0] ? (
            (() => {
              const videoData = product.videos[0];
              let parsedData;
              let isYouTube = false;
              let thumbnailUrl = '';
              let embedUrl = '';

              try {
                parsedData = JSON.parse(videoData);
                if (parsedData.type === 'youtube') {
                  isYouTube = true;
                  thumbnailUrl = parsedData.thumbnail;
                  embedUrl = `https://www.youtube.com/embed/${parsedData.videoId}`;
                }
              } catch {
                isYouTube = videoData.includes('youtube.com') || videoData.includes('youtu.be');
              }

              if (isYouTube) {
                return (
                  <div className="relative">
                    <img
                      src={thumbnailUrl || product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        const target = e.target as HTMLImageElement;
                        target.src = product.image;
                      }}
                    />
                    <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center group-hover:bg-red-600/60 transition-colors">
                      <div className="text-center text-white">
                        <Play className="w-12 h-12 mx-auto mb-2" fill="white" />
                        <p className="text-sm font-bold">YouTube</p>
                      </div>
                    </div>
                  </div>
                );
              } else {
                return (
                  <div className="relative">
                    <video
                      src={videoData}
                      className="w-full h-48 object-cover"
                      muted
                      playsInline
                      preload="metadata"
                      onError={(e) => {
                        console.error('خطأ في عرض الفيديو:', e);
                        const videoElement = e.target as HTMLVideoElement;
                        const container = videoElement.parentElement;
                        if (container) {
                          container.innerHTML = `
                            <img src="${product.image}" alt="${product.name}" class="w-full h-48 object-cover" />
                          `;
                        }
                      }}
                    />
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center group-hover:bg-black/30 transition-colors">
                      <Play className="w-12 h-12 text-white" />
                    </div>
                  </div>
                );
              }
            })()
          ) : (
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
            />
          )}
          
          {/* Badges */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            {product.isNew && (
              <Badge className="bg-success text-success-foreground">جديد</Badge>
            )}
            {product.isFeatured && (
              <Badge className="bg-warning text-warning-foreground">مميز</Badge>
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

          {/* Purchase Buttons */}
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
            >
              <ShoppingCart className="w-4 h-4 ml-2" />
              {product.inStock ? 'اطلب الآن' : 'مباع'}
            </Button>
            {product.inStock && (
              <Button 
                className="px-4 bg-green-500 hover:bg-green-600 text-white font-bold shadow-lg shadow-green-500/30 hover:shadow-green-500/50 transition-all duration-300"
                onClick={handlePurchase}
                title="تواصل معنا"
                style={{ textShadow: '0 0 10px rgba(255, 255, 255, 0.8)' }}
              >
                تواصل معنا
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Media Viewer Dialog */}
      <Dialog open={isMediaOpen} onOpenChange={setIsMediaOpen}>
        <DialogContent className="max-w-4xl">
          <DialogHeader>
            <DialogTitle className="heading-ar">{product.name}</DialogTitle>
          </DialogHeader>
          <div className="flex justify-center">
            {product.mediaType === 'video' && product.videos?.[0] ? (
              (() => {
                const videoData = product.videos[0];
                let parsedData;
                let isYouTube = false;
                let embedUrl = '';

                try {
                  parsedData = JSON.parse(videoData);
                  if (parsedData.type === 'youtube') {
                    isYouTube = true;
                    embedUrl = `https://www.youtube.com/embed/${parsedData.videoId}?autoplay=1`;
                  }
                } catch {
                  isYouTube = videoData.includes('youtube.com') || videoData.includes('youtu.be');
                }

                if (isYouTube) {
                  return (
                    <iframe
                      src={embedUrl}
                      className="max-w-full max-h-[70vh] rounded-lg"
                      width="800"
                      height="450"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  );
                } else {
                  return (
                    <video
                      src={videoData}
                      controls
                      className="max-w-full max-h-[70vh] rounded-lg"
                      autoPlay
                      preload="metadata"
                      playsInline
                    />
                  );
                }
              })()
            ) : (
              <img
                src={product.image}
                alt={product.name}
                className="max-w-full max-h-[70vh] rounded-lg object-contain"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default MediaCard;