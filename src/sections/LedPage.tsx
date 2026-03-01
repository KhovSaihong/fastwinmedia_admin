import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  CheckCircle,
  MapPin,
  Send,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

export type LedLocationId = 'phnomPenh' | 'provinces';

export interface LedItem {
  id: string;
  imageUrl: string;
  location: string;
  mapCoords: string;
  operationTime: string;
  size: string;
  pixel: string;
  tag?: string;
}

interface LedPageProps {
  onBack: () => void;
}

const LOCATION_IDS: LedLocationId[] = ['phnomPenh', 'provinces'];

const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200';

function createEmptyItem(): LedItem {
  return {
    id: crypto.randomUUID(),
    imageUrl: '',
    location: '',
    mapCoords: '',
    operationTime: '',
    size: '',
    pixel: '',
    tag: '',
  };
}

const SAMPLE_ITEM: LedItem = {
  id: crypto.randomUUID(),
  imageUrl: 'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600',
  location: 'TVK TV Station',
  mapCoords: '11.58574, 104.90057',
  operationTime: '7am - 10pm',
  size: '(W) 10m x (H) 6m',
  pixel: '(W) 1440 x (H) 864px',
  tag: 'Doun Penh',
};

type ContentMap = Record<LedLocationId, LedItem[]>;

function createInitialContent(): ContentMap {
  return {
    phnomPenh: [{ ...SAMPLE_ITEM, id: crypto.randomUUID() }],
    provinces: [],
  };
}

export function LedPage({ onBack }: LedPageProps) {
  const { t } = useTranslation();
  const [activeLocation, setActiveLocation] = useState<LedLocationId>('phnomPenh');
  const [bannerImage, setBannerImage] = useState(DEFAULT_BANNER);
  const [content, setContent] = useState<ContentMap>(createInitialContent);
  const [sheetMode, setSheetMode] = useState<'banner' | 'item' | null>(null);
  const [editingItemIndex, setEditingItemIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const items = content[activeLocation];

  const updateItem = (index: number, updates: Partial<LedItem>) => {
    setContent((prev) => ({
      ...prev,
      [activeLocation]: prev[activeLocation].map((item, i) =>
        i === index ? { ...item, ...updates } : item
      ),
    }));
  };

  const addItem = () => {
    const newItem = createEmptyItem();
    setContent((prev) => ({
      ...prev,
      [activeLocation]: [...prev[activeLocation], newItem],
    }));
    setEditingItemIndex(items.length);
    setSheetMode('item');
  };

  const removeItem = (index: number) => {
    setContent((prev) => ({
      ...prev,
      [activeLocation]: prev[activeLocation].filter((_, i) => i !== index),
    }));
    setSheetMode(null);
    setEditingItemIndex(null);
  };

  const openItemSheet = (index: number) => {
    setEditingItemIndex(index);
    setSheetMode('item');
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const activeItem = editingItemIndex !== null ? items[editingItemIndex] : null;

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
                  {t('pages.led.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.led.subtitle')}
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
          <h2 className="text-lg font-semibold">{t('pages.led.bannerTitle')}</h2>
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
                  {t('pages.led.noBanner')}
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center pointer-events-none">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-md bg-black/50 text-white text-sm font-medium">
                  {t('pages.led.editBanner')}
                </span>
              </div>
            </div>
            <div className="px-4 py-2 border-t flex items-center justify-between" style={{ borderColor: 'hsl(var(--border))' }}>
              <span className="text-sm text-muted-foreground">{t('pages.led.bannerHint')}</span>
              <span className="text-sm font-medium text-primary">{t('pages.led.editBanner')}</span>
            </div>
          </button>
        </section>

        {/* Location tabs: Phnom Penh | Provinces */}
        <div className="flex flex-wrap gap-2 border-b pb-4" style={{ borderColor: 'hsl(var(--border))' }}>
          <span className="text-sm font-medium text-muted-foreground w-full sm:w-auto">{t('pages.led.sectionLabel')}</span>
          {LOCATION_IDS.map((locId) => (
            <button
              key={locId}
              type="button"
              onClick={() => setActiveLocation(locId)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeLocation === locId
                  ? 'bg-primary/15 text-primary border-b-2 border-primary'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {t(`pages.led.locations.${locId}`)}
            </button>
          ))}
        </div>

        {/* LED listings */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{t('pages.led.listingsTitle')}</h2>
            <Button variant="outline" size="sm" onClick={addItem}>
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.led.addListing')}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{t('pages.led.clickCardToEdit')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {items.map((item, index) => (
              <button
                key={item.id}
                type="button"
                onClick={() => openItemSheet(index)}
                className="text-left rounded-xl border overflow-hidden bg-card transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50"
                style={{ borderColor: 'hsl(var(--border))' }}
              >
                <div className="aspect-video bg-muted relative">
                  {item.imageUrl ? (
                    <img
                      src={item.imageUrl}
                      alt=""
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground text-2xl">
                      {index + 1}
                    </div>
                  )}
                  {item.tag && (
                    <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-medium bg-orange-500/90 text-white">
                      {item.tag}
                    </span>
                  )}
                  <div className="absolute bottom-0 left-0 right-0 py-1.5 px-2 bg-green-800/90 text-white text-xs font-medium text-center">
                    AVAILABLE
                  </div>
                </div>
                <div className="p-4 space-y-3">
                  <p className="font-medium text-primary text-center truncate">{item.location || t('pages.led.noLocation')}</p>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {item.mapCoords && <li>• {t('pages.led.gpsLabel')}: {item.mapCoords}</li>}
                    {item.operationTime && <li>• {t('pages.led.operationTimeLabel')}: {item.operationTime}</li>}
                    {item.size && <li>• {t('pages.led.sizeLabel')}: {item.size}</li>}
                    {item.pixel && <li>• {t('pages.led.pixelLabel')}: {item.pixel}</li>}
                  </ul>
                  <div className="flex gap-2 pt-2 justify-end">
                    <span className="inline-flex items-center gap-1 text-xs text-orange-600 font-medium">
                      <MapPin className="w-3.5 h-3.5" /> MAP
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs text-primary font-medium">
                      <Send className="w-3.5 h-3.5" /> CONTACT
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      {/* Edit banner sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'banner'}
        onClose={() => setSheetMode(null)}
        title={t('pages.led.bannerSheetTitle')}
        size="md"
        footer={
          <Button onClick={() => setSheetMode(null)} className="w-full">
            {t('common.done')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Label>{t('pages.led.bannerImageLabel')}</Label>
          <ImagePicker
            value={bannerImage}
            onChange={setBannerImage}
            placeholder={t('pages.led.chooseImage')}
          />
        </div>
      </SlideInSheet>

      {/* Edit LED item sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'item' && activeItem !== null}
        onClose={() => { setSheetMode(null); setEditingItemIndex(null); }}
        title={t('pages.led.editListing')}
        size="lg"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => editingItemIndex !== null && removeItem(editingItemIndex)}
              disabled={editingItemIndex === null}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {t('common.delete')}
            </Button>
            <Button onClick={() => { setSheetMode(null); setEditingItemIndex(null); }}>
              {t('common.done')}
            </Button>
          </div>
        }
      >
        {activeItem && editingItemIndex !== null && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.led.imageLabel')}</Label>
              <ImagePicker
                value={activeItem.imageUrl}
                onChange={(url) => updateItem(editingItemIndex, { imageUrl: url })}
                placeholder={t('pages.led.chooseImage')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.led.locationLabel')}</Label>
              <Input
                value={activeItem.location}
                onChange={(e) => updateItem(editingItemIndex, { location: e.target.value })}
                placeholder={t('pages.led.locationPlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.led.gpsLabel')}</Label>
              <Input
                value={activeItem.mapCoords}
                onChange={(e) => updateItem(editingItemIndex, { mapCoords: e.target.value })}
                placeholder={t('pages.led.gpsPlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.led.tagLabel')}</Label>
              <Input
                value={activeItem.tag ?? ''}
                onChange={(e) => updateItem(editingItemIndex, { tag: e.target.value })}
                placeholder={t('pages.led.tagPlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.led.operationTimeLabel')}</Label>
              <Input
                value={activeItem.operationTime}
                onChange={(e) => updateItem(editingItemIndex, { operationTime: e.target.value })}
                placeholder={t('pages.led.operationTimePlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.led.sizeLabel')}</Label>
              <Input
                value={activeItem.size}
                onChange={(e) => updateItem(editingItemIndex, { size: e.target.value })}
                placeholder={t('pages.led.sizePlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.led.pixelLabel')}</Label>
              <Input
                value={activeItem.pixel}
                onChange={(e) => updateItem(editingItemIndex, { pixel: e.target.value })}
                placeholder={t('pages.led.pixelPlaceholder')}
              />
            </div>
          </div>
        )}
      </SlideInSheet>
    </div>
  );
}
