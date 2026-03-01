import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  CheckCircle,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

export interface Slide {
  id: string;
  imageUrl: string;
  headerText: string;
  bodyText: string;
  linkUrl: string;
  linkText: string;
}

interface SlideshowPageProps {
  onBack: () => void;
}

const STOCK_IMAGES = [
  'https://images.unsplash.com/photo-1569163139394-de4798aa62b9?w=800',
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800',
  'https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?w=800',
];

const createEmptySlide = (imageUrl = ''): Slide => ({
  id: crypto.randomUUID(),
  imageUrl,
  headerText: '',
  bodyText: '',
  linkUrl: '',
  linkText: '',
});

const createInitialSlides = (): Slide[] =>
  STOCK_IMAGES.map((imageUrl, i) => ({
    ...createEmptySlide(imageUrl),
    headerText: i === 0 ? 'Exclusive Ads Box' : '',
    bodyText: i === 0 ? "Fastwin's Exclusive Ads box gives your brand an unbeatable advantage." : '',
    linkText: i === 0 ? 'Get in touch' : '',
  }));

export function SlideshowPage({ onBack }: SlideshowPageProps) {
  const { t } = useTranslation();
  const [slides, setSlides] = useState<Slide[]>(() => createInitialSlides());
  const [activeIndex, setActiveIndex] = useState(0);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const activeSlide = slides[activeIndex];

  const updateSlide = (index: number, updates: Partial<Slide>) => {
    setSlides((prev) =>
      prev.map((s, i) => (i === index ? { ...s, ...updates } : s))
    );
  };

  const addSlide = () => {
    setSlides((prev) => [...prev, createEmptySlide('')]);
    setActiveIndex(slides.length);
    setSheetOpen(true);
  };

  const removeSlide = (index: number) => {
    if (slides.length <= 1) return;
    setSlides((prev) => prev.filter((_, i) => i !== index));
    setActiveIndex((prev) =>
      prev >= slides.length - 1 ? Math.max(0, prev - 1) : prev
    );
    setSheetOpen(false);
  };

  const openEditSheet = (index: number) => {
    setActiveIndex(index);
    setSheetOpen(true);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div
      className="min-h-screen"
      style={{ backgroundColor: 'hsl(var(--background))' }}
    >
      <div className="profile-banner">
        <div className="content-container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={onBack}
                className="text-white hover:bg-white/20"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                {t('common.back')}
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-white">
                  {t('pages.slideshow.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.slideshow.subtitle')}
                </p>
              </div>
            </div>
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-white text-blue-700 hover:bg-blue-50"
            >
              {isSaving ? (
                <span className="flex items-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-blue-700"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  {t('common.saving')}
                </span>
              ) : showSuccess ? (
                <>
                  <CheckCircle className="w-4 h-4 mr-2 text-green-600" />
                  {t('common.success')}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {t('common.save')}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <div className="content-container py-8">
        {/* Grid of slides - preview image inside each card */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => openEditSheet(index)}
              className="group relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50 text-left"
              style={{ borderColor: 'hsl(var(--border))' }}
            >
              <div className="absolute inset-0 bg-muted">
                {slide.imageUrl ? (
                  <img
                    src={slide.imageUrl}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const el = e.target as HTMLImageElement;
                      el.style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <span className="text-2xl font-medium">{index + 1}</span>
                  </div>
                )}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="absolute bottom-0 left-0 right-0 p-2 bg-black/50 text-white text-sm font-medium truncate">
                {slide.headerText || `${t('pages.slideshow.slide')} ${index + 1}`}
              </div>
            </button>
          ))}
          {/* Add slide card */}
          <button
            type="button"
            onClick={addSlide}
            className="aspect-[4/3] rounded-xl border-2 border-dashed flex items-center justify-center gap-2 transition-colors hover:bg-muted/50 hover:border-primary/50"
            style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}
          >
            <Plus className="w-8 h-8" />
            <span className="text-sm font-medium">{t('pages.slideshow.addSlide')}</span>
          </button>
        </div>
      </div>

      {/* Edit in slide-in sheet */}
      <SlideInSheet
        isOpen={sheetOpen}
        onClose={() => setSheetOpen(false)}
        title={`${t('pages.slideshow.editingSlide')} ${activeIndex + 1}`}
        size="lg"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => activeSlide && removeSlide(activeIndex)}
              disabled={!activeSlide || slides.length <= 1}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {t('common.delete')}
            </Button>
            <Button onClick={() => setSheetOpen(false)}>
              {t('common.done')}
            </Button>
          </div>
        }
      >
        {activeSlide && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.slideshow.image')}</Label>
              <ImagePicker
                value={activeSlide.imageUrl}
                onChange={(url) => updateSlide(activeIndex, { imageUrl: url })}
                placeholder={t('pages.slideshow.chooseImage')}
              />
            </div>

            <div className="space-y-2">
              <Label>{t('pages.slideshow.headerText')}</Label>
              <Input
                placeholder={t('pages.slideshow.headerPlaceholder')}
                value={activeSlide.headerText}
                onChange={(e) =>
                  updateSlide(activeIndex, { headerText: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>{t('pages.slideshow.bodyText')}</Label>
              <textarea
                placeholder={t('pages.slideshow.bodyPlaceholder')}
                value={activeSlide.bodyText}
                onChange={(e) =>
                  updateSlide(activeIndex, { bodyText: e.target.value })
                }
                rows={4}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ borderColor: 'hsl(var(--input))' }}
              />
            </div>

            <div className="space-y-2">
              <Label>{t('pages.slideshow.linkText')}</Label>
              <Input
                placeholder={t('pages.slideshow.linkTextPlaceholder')}
                value={activeSlide.linkText}
                onChange={(e) =>
                  updateSlide(activeIndex, { linkText: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label>{t('pages.slideshow.linkUrl')}</Label>
              <Input
                placeholder={t('pages.slideshow.linkUrlPlaceholder')}
                value={activeSlide.linkUrl}
                onChange={(e) =>
                  updateSlide(activeIndex, { linkUrl: e.target.value })
                }
              />
            </div>
          </div>
        )}
      </SlideInSheet>
    </div>
  );
}
