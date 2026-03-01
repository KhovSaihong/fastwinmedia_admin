import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';

const DEFAULT_EMAIL = 'contact@fastwinmedia.com';
const DEFAULT_PHONE = '+855 12 345 678';
const DEFAULT_LOCATION = 'Phnom Penh, Cambodia';

interface ContactInfoSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ContactInfoSheet({ isOpen, onClose }: ContactInfoSheetProps) {
  const { t } = useTranslation();
  const [email, setEmail] = useState(DEFAULT_EMAIL);
  const [phone, setPhone] = useState(DEFAULT_PHONE);
  const [location, setLocation] = useState(DEFAULT_LOCATION);

  return (
    <SlideInSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('pages.contact.contactInfoSheetTitle')}
      size="md"
      footer={
        <Button onClick={onClose} className="w-full">
          {t('common.done')}
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>{t('pages.contact.emailLabel')}</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('pages.contact.emailPlaceholder')}
          />
        </div>
        <div className="space-y-2">
          <Label>{t('pages.contact.phoneLabel')}</Label>
          <Input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={t('pages.contact.phonePlaceholder')}
          />
        </div>
        <div className="space-y-2">
          <Label>{t('pages.contact.locationLabel')}</Label>
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder={t('pages.contact.locationPlaceholder')}
          />
        </div>
      </div>
    </SlideInSheet>
  );
}
