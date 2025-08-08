import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Upload, X, Plus, Image as ImageIcon } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface MediaGalleryUploaderProps {
  value: string[];
  onChange: (images: string[]) => void;
  label?: string;
}

const MediaGalleryUploader = ({ value = [], onChange, label = "معرض الصور" }: MediaGalleryUploaderProps) => {
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const [urlInput, setUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddUrl = () => {
    if (!urlInput.trim()) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال رابط الصورة",
        variant: "destructive"
      });
      return;
    }

    // Simple URL validation
    try {
      new URL(urlInput);
      onChange([...value, urlInput]);
      setUrlInput('');
      toast({
        title: "تم بنجاح",
        description: "تم إضافة الصورة"
      });
    } catch {
      toast({
        title: "خطأ",
        description: "رابط غير صحيح",
        variant: "destructive"
      });
    }
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    // Validate file types
    const invalidFiles = files.filter(file => !file.type.startsWith('image/'));
    if (invalidFiles.length > 0) {
      toast({
        title: "خطأ في نوع الملف",
        description: "يرجى رفع ملفات صور فقط",
        variant: "destructive"
      });
      return;
    }

    // Validate file sizes (max 5MB each)
    const oversizedFiles = files.filter(file => file.size > 5 * 1024 * 1024);
    if (oversizedFiles.length > 0) {
      toast({
        title: "حجم الملف كبير",
        description: "يجب أن يكون حجم كل صورة أقل من 5 ميجابايت",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);

    try {
      // Create object URLs for the images
      const imageUrls = files.map(file => URL.createObjectURL(file));
      onChange([...value, ...imageUrls]);
      
      toast({
        title: "تم رفع الصور",
        description: `تم رفع ${files.length} صورة بنجاح`
      });
    } catch (error) {
      console.error('Error uploading images:', error);
      toast({
        title: "خطأ في الرفع",
        description: "حدث خطأ أثناء رفع الصور",
        variant: "destructive"
      });
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeImage = (index: number) => {
    const newImages = value.filter((_, i) => i !== index);
    onChange(newImages);
    toast({
      title: "تم الحذف",
      description: "تم حذف الصورة"
    });
  };

  return (
    <div className="space-y-4">
      <Label className="text-ar text-lg font-bold">{label}</Label>
      
      {/* Current Images Display */}
      {value.length > 0 && (
        <div className="grid grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-4">
          {value.map((image, index) => (
            <div key={index} className="relative group">
              <img
                src={image}
                alt={`صورة ${index + 1}`}
                className="w-full h-20 object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                <ImageIcon className="w-5 h-5 text-white" />
              </div>
              <Button
                variant="destructive"
                size="sm"
                className="absolute top-1 right-1 w-5 h-5 p-0"
                onClick={() => removeImage(index)}
              >
                <X className="w-3 h-3" />
              </Button>
            </div>
          ))}
        </div>
      )}

      {/* Upload Methods */}
      <Tabs defaultValue="url" onValueChange={(v) => setUploadMethod(v as 'url' | 'file')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="url">رابط صورة</TabsTrigger>
          <TabsTrigger value="file">رفع ملفات</TabsTrigger>
        </TabsList>
        
        <TabsContent value="url" className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="ادخل رابط الصورة"
              className="text-ar"
            />
            <Button onClick={handleAddUrl}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-ar text-sm text-muted-foreground">
            يمكنك إضافة روابط صور من الإنترنت
          </p>
        </TabsContent>
        
        <TabsContent value="file" className="space-y-4">
          <div 
            className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handleFileUpload}
              className="hidden"
            />
            
            {isUploading ? (
              <div className="space-y-2">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-ar text-sm">جاري رفع الصور...</p>
              </div>
            ) : (
              <div className="space-y-2">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                <p className="text-ar text-sm">اضغط لرفع صور أو اسحب الملفات هنا</p>
                <p className="text-ar text-xs text-muted-foreground">
                  أقصى حجم لكل صورة: 5 ميجابايت | يمكن رفع عدة صور مرة واحدة
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default MediaGalleryUploader;