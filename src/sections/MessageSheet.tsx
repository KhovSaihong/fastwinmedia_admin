import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';

const DEFAULT_MESSAGE = 'Get in touch with us for your advertising needs. We\'d love to hear from you.';

interface MessageSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MessageSheet({ isOpen, onClose }: MessageSheetProps) {
  const { t } = useTranslation();
  const [message, setMessage] = useState(DEFAULT_MESSAGE);

  return (
    <SlideInSheet
      isOpen={isOpen}
      onClose={onClose}
      title={t('pages.contact.messageSheetTitle')}
      size="md"
      footer={
        <Button onClick={onClose} className="w-full">
          {t('common.done')}
        </Button>
      }
    >
      <div className="space-y-4">
        <Label>{t('pages.contact.messageLabel')}</Label>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={t('pages.contact.messagePlaceholder')}
          rows={6}
          className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          style={{ borderColor: 'hsl(var(--input))' }}
        />
      </div>
    </SlideInSheet>
  );
}
