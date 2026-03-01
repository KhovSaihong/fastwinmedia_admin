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
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

export type TukTukTabId =
  | 'stickerFormBoardInside'
  | 'sticker'
  | 'halfWrapSticker'
  | 'pvcBanner'
  | 'stickerOnFoamBoard'
  | 'fullCoverBanner'
  | 'roadShow';

interface TukTukPageProps {
  onBack: () => void;
}

const TAB_IDS: TukTukTabId[] = [
  'stickerFormBoardInside',
  'sticker',
  'halfWrapSticker',
  'pvcBanner',
  'stickerOnFoamBoard',
  'fullCoverBanner',
  'roadShow',
];

const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200';

const EXAMPLE_TUKTUK_IMAGES = [
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600',
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600',
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600',
];

function createInitialContent(): Record<TukTukTabId, string[]> {
  return TAB_IDS.reduce(
    (acc, id) => {
      acc[id] = id === 'sticker' ? [...EXAMPLE_TUKTUK_IMAGES] : [];
      return acc;
    },
    {} as Record<TukTukTabId, string[]>
  );
}

export function TukTukPage({ onBack }: TukTukPageProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<TukTukTabId>('stickerFormBoardInside');
  const [bannerImage, setBannerImage] = useState(DEFAULT_BANNER);
  const [content, setContent] = useState<Record<TukTukTabId, string[]>>(createInitialContent);
  const [sheetMode, setSheetMode] = useState<'banner' | 'image' | null>(null);
  const [editingImageIndex, setEditingImageIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const images = content[activeTab];

  const updateImages = (updates: string[]) => {
    setContent((prev) => ({ ...prev, [activeTab]: updates }));
  };

  const addImage = () => {
    updateImages([...images, '']);
    setEditingImageIndex(images.length);
    setSheetMode('image');
  };

  const updateImage = (index: number, url: string) => {
    setContent((prev) => ({
      ...prev,
      [activeTab]: prev[activeTab].map((img, i) => (i === index ? url : img)),
    }));
  };

  const removeImage = (index: number) => {
    updateImages(images.filter((_, i) => i !== index));
    setSheetMode(null);
    setEditingImageIndex(null);
  };

  const openImageSheet = (index: number) => {
    setEditingImageIndex(index);
    setSheetMode('image');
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
                  {t('pages.tukTuk.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.tukTuk.subtitle')}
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
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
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

      <div className="content-container py-6 space-y-8">
        {/* Page banner */}
        <section className="space-y-3">
          <h2 className="text-lg font-semibold">{t('pages.tukTuk.bannerTitle')}</h2>
          <button
            type="button"
            onClick={() => setSheetMode('banner')}
            className="group w-full rounded-xl border overflow-hidden bg-muted transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50 text-left"
            style={{ borderColor: 'hsl(var(--border))' }}
          >
            <div className="aspect-[3/1] sm:aspect-[4/1] relative">
              {bannerImage ? (
                <img
                  src={bannerImage}
                  alt=""
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = 'none';
                  }}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  {t('pages.tukTuk.noBanner')}
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center pointer-events-none">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-md bg-black/50 text-white text-sm font-medium">
                  {t('pages.tukTuk.editBanner')}
                </span>
              </div>
            </div>
            <div className="px-4 py-2 border-t flex items-center justify-between" style={{ borderColor: 'hsl(var(--border))' }}>
              <span className="text-sm text-muted-foreground">{t('pages.tukTuk.bannerHint')}</span>
              <span className="text-sm font-medium text-primary">{t('pages.tukTuk.editBanner')}</span>
            </div>
          </button>
        </section>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b pb-4" style={{ borderColor: 'hsl(var(--border))' }}>
          {TAB_IDS.map((tabId) => (
            <button
              key={tabId}
              type="button"
              onClick={() => setActiveTab(tabId)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeTab === tabId
                  ? 'bg-primary/15 text-primary'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {t(`pages.tukTuk.tabs.${tabId}`)}
            </button>
          ))}
        </div>

        {/* Example images for current option */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{t('pages.tukTuk.exampleImagesTitle')}</h2>
            <Button variant="outline" size="sm" onClick={addImage}>
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.tukTuk.addImage')}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{t('pages.tukTuk.clickImageToEdit')}</p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {images.map((url, index) => (
              <button
                key={index}
                type="button"
                onClick={() => openImageSheet(index)}
                className="aspect-video rounded-xl border overflow-hidden bg-muted transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50"
                style={{ borderColor: 'hsl(var(--border))' }}
              >
                {url ? (
                  <img
                    src={url}
                    alt=""
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = 'none';
                    }}
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl text-muted-foreground">
                    {index + 1}
                  </div>
                )}
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Edit example image sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'image' && editingImageIndex !== null}
        onClose={() => { setSheetMode(null); setEditingImageIndex(null); }}
        title={t('pages.tukTuk.editImage')}
        size="md"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => editingImageIndex !== null && removeImage(editingImageIndex)}
              disabled={editingImageIndex === null}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {t('common.delete')}
            </Button>
            <Button onClick={() => { setSheetMode(null); setEditingImageIndex(null); }}>
              {t('common.done')}
            </Button>
          </div>
        }
      >
        {editingImageIndex !== null && (
          <div className="space-y-4">
            <Label>{t('pages.tukTuk.exampleImageLabel')}</Label>
            <ImagePicker
              value={images[editingImageIndex] || ''}
              onChange={(url) => updateImage(editingImageIndex, url)}
              placeholder={t('pages.tukTuk.chooseImage')}
            />
          </div>
        )}
      </SlideInSheet>

      {/* Edit page banner sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'banner'}
        onClose={() => setSheetMode(null)}
        title={t('pages.tukTuk.bannerSheetTitle')}
        size="md"
        footer={
          <Button onClick={() => setSheetMode(null)} className="w-full">
            {t('common.done')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Label>{t('pages.tukTuk.bannerImageLabel')}</Label>
          <ImagePicker
            value={bannerImage}
            onChange={setBannerImage}
            placeholder={t('pages.tukTuk.chooseImage')}
          />
        </div>
      </SlideInSheet>
    </div>
  );
}
