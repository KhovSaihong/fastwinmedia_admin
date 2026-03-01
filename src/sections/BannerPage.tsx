import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

interface BannerPageProps {
  onBack: () => void;
}

const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200';

export function BannerPage({ onBack }: BannerPageProps) {
  const { t } = useTranslation();
  const [bannerImage, setBannerImage] = useState(DEFAULT_BANNER);
  const [sheetOpen, setSheetOpen] = useState(false);

  useEffect(() => {
    setSheetOpen(true);
  }, []);

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="profile-banner">
        <div className="content-container">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-white hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              {t('common.back')}
            </Button>
            <h1 className="text-2xl font-bold text-white">
              {t('pages.banner.title')}
            </h1>
          </div>
        </div>
      </div>

      <div className="content-container py-8">
        <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {t('pages.banner.hint')}
        </p>
      </div>

      <SlideInSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={t('pages.banner.sheetTitle')}
        size="md"
        footer={
          <Button onClick={() => setSheetOpen(false)} className="w-full">
            {t('common.done')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Label>{t('pages.banner.imageLabel')}</Label>
          <ImagePicker
            value={bannerImage}
            onChange={setBannerImage}
            placeholder={t('pages.banner.chooseImage')}
          />
        </div>
      </SlideInSheet>
    </div>
  );
}
