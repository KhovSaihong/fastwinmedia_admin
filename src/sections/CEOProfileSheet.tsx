import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400';
const DEFAULT_NAME = 'EK ROATANA';
const DEFAULT_POSITION = 'CEO';
const DEFAULT_EXPERIENCES = `10 years experience with a demonstrated history of working in the Entertainment industry.
Professional in Management, Strategic Planning, Strategy, Events, and Social Media.
Creative strategies & innovative marketing campaigns.
Has been experience for over six years in the outdoor advertising field in Cambodia.`;

interface CEOProfileSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CEOProfileSheet({ isOpen, onClose }: CEOProfileSheetProps) {
  const { t } = useTranslation();
  const [image, setImage] = useState(DEFAULT_IMAGE);
  const [name, setName] = useState(DEFAULT_NAME);
  const [position, setPosition] = useState(DEFAULT_POSITION);
  const [experiences, setExperiences] = useState(DEFAULT_EXPERIENCES);

  return (
    <SlideInSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('pages.ceoProfile.sheetTitle')}
      size="lg"
      footer={
        <Button onClick={onClose} className="w-full">
          {t('common.done')}
        </Button>
      }
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <Label>{t('pages.ceoProfile.imageLabel')}</Label>
          <ImagePicker
            value={image}
            onChange={setImage}
            placeholder={t('pages.ceoProfile.chooseImage')}
          />
        </div>
        <div className="space-y-2">
          <Label>{t('pages.ceoProfile.nameLabel')}</Label>
          <Input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t('pages.ceoProfile.namePlaceholder')}
          />
        </div>
        <div className="space-y-2">
          <Label>{t('pages.ceoProfile.positionLabel')}</Label>
          <Input
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            placeholder={t('pages.ceoProfile.positionPlaceholder')}
          />
        </div>
        <div className="space-y-2">
          <Label>{t('pages.ceoProfile.experiencesLabel')}</Label>
          <textarea
            value={experiences}
            onChange={(e) => setExperiences(e.target.value)}
            placeholder={t('pages.ceoProfile.experiencesPlaceholder')}
            rows={8}
            className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            style={{ borderColor: 'hsl(var(--input))' }}
          />
          <p className="text-xs text-muted-foreground">
            {t('pages.ceoProfile.experiencesHint')}
          </p>
        </div>
      </div>
    </SlideInSheet>
  );
}
