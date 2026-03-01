import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=1200';

interface BannerSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BannerSheet({ isOpen, onClose }: BannerSheetProps) {
  const { t } = useTranslation();
  const [bannerImage, setBannerImage] = useState(DEFAULT_BANNER);

  return (
    <SlideInSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('pages.banner.sheetTitle')}
      size="md"
      footer={
        <Button onClick={onClose} className="w-full">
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
  );
}
