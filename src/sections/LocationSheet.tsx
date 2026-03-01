import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';

const DEFAULT_LATITUDE = '11.5564';
const DEFAULT_LONGITUDE = '104.9282';

interface LocationSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function LocationSheet({ isOpen, onClose }: LocationSheetProps) {
  const { t } = useTranslation();
  const [latitude, setLatitude] = useState(DEFAULT_LATITUDE);
  const [longitude, setLongitude] = useState(DEFAULT_LONGITUDE);

  return (
    <SlideInSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('pages.contact.locationSheetTitle')}
      size="md"
      footer={
        <Button onClick={onClose} className="w-full">
          {t('common.done')}
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>{t('pages.contact.latitudeLabel')}</Label>
          <Input
            type="text"
            inputMode="decimal"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            placeholder={t('pages.contact.latitudePlaceholder')}
          />
        </div>
        <div className="space-y-2">
          <Label>{t('pages.contact.longitudeLabel')}</Label>
          <Input
            type="text"
            inputMode="decimal"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            placeholder={t('pages.contact.longitudePlaceholder')}
          />
        </div>
      </div>
    </SlideInSheet>
  );
}
