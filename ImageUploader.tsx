import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Upload, Image as ImageIcon, Link } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface ImageUploaderProps {
  value: string;
  onChange: (url: string) => void;
  label?: string;
}

const ImageUploader = ({ value, onChange, label = 'صورة المنتج' }: ImageUploaderProps) => {
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: "خطأ في نوع الملف",
        description: "يرجى اختيار صورة فقط",
        variant: "destructive",
      });
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      toast({
        title: "حجم الملف كبير",
        description: "حجم الصورة يجب أن يكون أقل من 5 ميجابايت",
        variant: "destructive",
      });
      return;
    }

    setIsUploading(true);
    
    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onChange(result);
        setIsUploading(false);
        toast({
          title: "تم رفع الصورة بنجاح",
          description: "تم حفظ الصورة في المتصفح",
        });
      };
      reader.readAsDataURL(file);
    } catch (error) {
      setIsUploading(false);
      toast({
        title: "خطأ في رفع الصورة",
        description: "حدث خطأ أثناء رفع الصورة",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-4">
      <Label className="text-base font-semibold">{label}</Label>
      
      {/* Upload Method Selector */}
      <div className="flex gap-2 p-1 bg-muted rounded-lg">
        <Button
          type="button"
          variant={uploadMethod === 'url' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setUploadMethod('url')}
          className="flex-1"
        >
          <Link className="w-4 h-4 ml-1" />
          رابط
        </Button>
        <Button
          type="button"
          variant={uploadMethod === 'file' ? 'default' : 'ghost'}
          size="sm"
          onClick={() => setUploadMethod('file')}
          className="flex-1"
        >
          <Upload className="w-4 h-4 ml-1" />
          رفع ملف
        </Button>
      </div>

      {/* Current Image Preview */}
      {value && (
        <div className="relative w-full h-32 border border-border rounded-lg overflow-hidden">
          <img
            src={value}
            alt="معاينة الصورة"
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.src = 'https://via.placeholder.com/300x200?text=صورة+غير+متاحة';
            }}
          />
          <div className="absolute inset-0 bg-black/50 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
            <Button
              type="button"
              size="sm"
              variant="destructive"
              onClick={() => onChange('https://via.placeholder.com/300x200')}
            >
              حذف الصورة
            </Button>
          </div>
        </div>
      )}

      {/* Upload Interface */}
      {uploadMethod === 'url' ? (
        <div>
          <Label htmlFor="imageUrl">رابط الصورة</Label>
          <Input
            id="imageUrl"
            type="url"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://example.com/image.jpg"
            className="mt-1"
          />
        </div>
      ) : (
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            onClick={() => fileInputRef.current?.click()}
            disabled={isUploading}
            className="w-full h-20 border-dashed border-2 hover:border-primary"
          >
            <div className="text-center">
              {isUploading ? (
                <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
              ) : (
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
              )}
              <div className="text-sm text-muted-foreground">
                {isUploading ? 'جاري الرفع...' : 'اضغط لاختيار صورة أو اسحبها هنا'}
              </div>
              <div className="text-xs text-muted-foreground">
                JPG, PNG, GIF حتى 5MB
              </div>
            </div>
          </Button>
        </div>
      )}
    </div>
  );
};

export default ImageUploader;