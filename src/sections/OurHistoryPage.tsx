import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

interface OurHistoryPageProps {
  onBack: () => void;
}

const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800';
const DEFAULT_BODY = `In 2017, FastWin Media Co., Ltd. Founded by our dear CEO, Mrs. Ek Rotana.

In the past, our primary focus was on Out of Home (OOH) Advertising, which included billboards and LED billboards. Later in 2023, we received authorization to provide City Bus Advertising Services.

Our commitment to delivering the Best Advertising Service has enabled us to stay in business for nearly a decade.`;

export function OurHistoryPage({ onBack }: OurHistoryPageProps) {
  const { t } = useTranslation();
  const [image, setImage] = useState(DEFAULT_IMAGE);
  const [bodyText, setBodyText] = useState(DEFAULT_BODY);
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
              {t('pages.ourHistory.title')}
            </h1>
          </div>
        </div>
      </div>

      <div className="content-container py-8">
        <p className="text-sm" style={{ color: 'hsl(var(--muted-foreground))' }}>
          {t('pages.ourHistory.hint')}
        </p>
      </div>

      <SlideInSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={t('pages.ourHistory.sheetTitle')}
        size="lg"
        footer={
          <Button onClick={() => setSheetOpen(false)} className="w-full">
            {t('common.done')}
          </Button>
        }
      >
        <div className="space-y-4">
          <div className="space-y-2">
            <Label>{t('pages.ourHistory.imageLabel')}</Label>
            <ImagePicker
              value={image}
              onChange={setImage}
              placeholder={t('pages.ourHistory.chooseImage')}
            />
          </div>
          <div className="space-y-2">
            <Label>{t('pages.ourHistory.bodyLabel')}</Label>
            <textarea
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              placeholder={t('pages.ourHistory.bodyPlaceholder')}
              rows={8}
              className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              style={{ borderColor: 'hsl(var(--input))' }}
            />
          </div>
        </div>
      </SlideInSheet>
    </div>
  );
}
