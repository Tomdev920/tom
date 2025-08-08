import { useState, useRef } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Upload, Play, X, Plus } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

interface VideoUploaderProps {
  value: string[];
  onChange: (videos: string[]) => void;
  label?: string;
}

const VideoUploader = ({ value = [], onChange, label = "رفع فيديوهات" }: VideoUploaderProps) => {
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('url');
  const [urlInput, setUrlInput] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // استخراج YouTube video ID
  const getYouTubeVideoId = (url: string): string | null => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  // إنشاء YouTube thumbnail URL
  const getYouTubeThumbnail = (videoId: string): string => {
    return `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`;
  };

  const handleAddUrl = () => {
    if (!urlInput.trim()) {
      toast({
        title: "خطأ",
        description: "يرجى إدخال رابط الفيديو",
        variant: "destructive"
      });
      return;
    }

    // التحقق من روابط YouTube
    const youtubeVideoId = getYouTubeVideoId(urlInput);
    
    if (youtubeVideoId) {
      // إضافة رابط YouTube مع معرف الفيديو
      const youtubeData = {
        url: urlInput,
        videoId: youtubeVideoId,
        thumbnail: getYouTubeThumbnail(youtubeVideoId),
        type: 'youtube'
      };
      
      onChange([...value, JSON.stringify(youtubeData)]);
      setUrlInput('');
      toast({
        title: "تم بنجاح",
        description: "تم إضافة فيديو YouTube"
      });
      return;
    }

    // التحقق من الروابط العادية
    try {
      new URL(urlInput);
      onChange([...value, urlInput]);
      setUrlInput('');
      toast({
        title: "تم بنجاح",
        description: "تم إضافة الفيديو"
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
    const file = event.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith('video/')) {
      toast({
        title: "خطأ في نوع الملف",
        description: "يرجى رفع ملف فيديو فقط",
        variant: "destructive"
      });
      return;
    }

    // Validate file size (max 50MB)
    if (file.size > 50 * 1024 * 1024) {
      toast({
        title: "حجم الملف كبير",
        description: "يجب أن يكون حجم الفيديو أقل من 50 ميجابايت",
        variant: "destructive"
      });
      return;
    }

    setIsUploading(true);
    
    console.log('رفع فيديو - معلومات الملف:', {
      name: file.name,
      type: file.type,
      size: file.size,
      lastModified: file.lastModified
    });

    try {
      // إنشاء FileReader لقراءة الملف كـ Data URL
      const reader = new FileReader();
      
      reader.onload = (e) => {
        const videoDataUrl = e.target?.result as string;
        console.log('تم إنشاء Data URL للفيديو:', videoDataUrl.substring(0, 100) + '...');
        
        // إضافة الفيديو للقائمة
        onChange([...value, videoDataUrl]);
        
        toast({
          title: "تم رفع الفيديو",
          description: "تم رفع الفيديو بنجاح"
        });
        
        setIsUploading(false);
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      };
      
      reader.onerror = (error) => {
        console.error('خطأ في قراءة الفيديو:', error);
        toast({
          title: "خطأ في قراءة الفيديو",
          description: "فشل في قراءة ملف الفيديو",
          variant: "destructive"
        });
        setIsUploading(false);
      };
      
      // قراءة الملف كـ Data URL
      reader.readAsDataURL(file);
      
    } catch (error) {
      console.error('خطأ عام في رفع الفيديو:', error);
      toast({
        title: "خطأ في الرفع",
        description: "حدث خطأ أثناء رفع الفيديو",
        variant: "destructive"
      });
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const removeVideo = (index: number) => {
    const newVideos = value.filter((_, i) => i !== index);
    onChange(newVideos);
    toast({
      title: "تم الحذف",
      description: "تم حذف الفيديو"
    });
  };

  return (
    <div className="space-y-4">
      <Label className="text-ar text-lg font-bold">{label}</Label>
      
      {/* Current Videos Display */}
      {value.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {value.map((video, index) => {
            // التحقق من نوع الفيديو
            let videoData;
            let isYouTube = false;
            let thumbnailUrl = '';
            let videoUrl = video;

            try {
              videoData = JSON.parse(video);
              if (videoData.type === 'youtube') {
                isYouTube = true;
                thumbnailUrl = videoData.thumbnail;
                videoUrl = videoData.url;
              }
            } catch {
              // ليس JSON، فهو رابط عادي
              isYouTube = video.includes('youtube.com') || video.includes('youtu.be');
            }

            return (
              <div key={index} className="relative group">
                <div className="relative w-full h-24 bg-muted rounded-lg overflow-hidden">
                  {isYouTube ? (
                    // عرض YouTube thumbnail
                    <div className="relative w-full h-full">
                      <img
                        src={thumbnailUrl || `https://img.youtube.com/vi/${videoData?.videoId || 'default'}/maxresdefault.jpg`}
                        alt="YouTube Thumbnail"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `https://img.youtube.com/vi/${videoData?.videoId || 'default'}/hqdefault.jpg`;
                        }}
                      />
                      <div className="absolute inset-0 bg-red-600/80 flex items-center justify-center">
                        <div className="text-center text-white">
                          <Play className="w-6 h-6 mx-auto mb-1" fill="white" />
                          <p className="text-xs font-bold">YouTube</p>
                        </div>
                      </div>
                    </div>
                  ) : video.startsWith('data:video') ? (
                    // الفيديوهات المحلية
                    <video
                      src={video}
                      className="w-full h-full object-cover"
                      controls={false}
                      muted
                      playsInline
                      preload="metadata"
                      onLoadedData={() => {
                        console.log('تم تحميل فيديو محلي بنجاح');
                      }}
                      onError={(e) => {
                        console.error('خطأ في عرض الفيديو المحلي:', e);
                      }}
                    />
                  ) : (
                    // الفيديوهات العادية
                    <video
                      src={video}
                      className="w-full h-full object-cover"
                      controls={false}
                      muted
                      playsInline
                      preload="metadata"
                      onError={(e) => {
                        console.error('خطأ في عرض الفيديو:', e);
                        const videoElement = e.target as HTMLVideoElement;
                        const container = videoElement.parentElement;
                        if (container) {
                          container.innerHTML = `
                            <div class="w-full h-full bg-muted flex items-center justify-center">
                              <div class="text-center">
                                <div class="w-8 h-8 mx-auto mb-1 bg-primary/20 rounded-full flex items-center justify-center">
                                  <svg class="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M8 5v10l7-5-7-5z"/>
                                  </svg>
                                </div>
                                <p class="text-xs text-muted-foreground">فيديو</p>
                              </div>
                            </div>
                          `;
                        }
                      }}
                    />
                  )}
                  
                  {!isYouTube && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="w-6 h-6 text-white" />
                    </div>
                  )}
                </div>
                
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-1 right-1 w-6 h-6 p-0"
                  onClick={() => removeVideo(index)}
                >
                  <X className="w-3 h-3" />
                </Button>
              </div>
            );
          })}
        </div>
      )}

      {/* Upload Methods */}
      <Tabs defaultValue="url" onValueChange={(v) => setUploadMethod(v as 'url' | 'file')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="url">رابط فيديو</TabsTrigger>
          <TabsTrigger value="file">رفع ملف</TabsTrigger>
        </TabsList>
        
        <TabsContent value="url" className="space-y-4">
          <div className="flex gap-2">
            <Input
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="ادخل رابط الفيديو (YouTube, MP4, etc.)"
              className="text-ar"
            />
            <Button onClick={handleAddUrl}>
              <Plus className="w-4 h-4" />
            </Button>
          </div>
          <p className="text-ar text-sm text-muted-foreground">
            يمكنك إضافة روابط من YouTube أو ملفات MP4 مباشرة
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
              accept="video/*"
              onChange={handleFileUpload}
              className="hidden"
            />
            
            {isUploading ? (
              <div className="space-y-2">
                <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-ar text-sm">جاري رفع الفيديو...</p>
              </div>
            ) : (
              <div className="space-y-2">
                <Upload className="w-8 h-8 mx-auto text-muted-foreground" />
                <p className="text-ar text-sm">اضغط لرفع فيديو أو اسحب الملف هنا</p>
                <p className="text-ar text-xs text-muted-foreground">
                  أقصى حجم: 50 ميجابايت | الأنواع المدعومة: MP4, AVI, MOV
                </p>
              </div>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default VideoUploader;