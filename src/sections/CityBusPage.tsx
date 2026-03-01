import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  CheckCircle,
  Bus,
  MapPin,
  Calendar,
  Package,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';
import { ImagePicker } from '@/components/ImagePicker';

export type CityBusTabId = 'fullWrap' | 'busShelter' | 'busStop' | 'inBus' | 'moveTv';

export interface InfoCard {
  id: string;
  title: string;
  body: string;
}

export interface TabContent {
  infoCards: InfoCard[];
  images: string[];
}

interface CityBusPageProps {
  onBack: () => void;
}

const TAB_IDS: CityBusTabId[] = ['fullWrap', 'busShelter', 'busStop', 'inBus', 'moveTv'];

const DEFAULT_FULL_WRAP_CARDS: InfoCard[] = [
  {
    id: crypto.randomUUID(),
    title: '120 Cars right now available for advertising',
    body: 'All the cars are driving from 5:30am to 8:30pm everyday. So your ads will highly effective to your target audience.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Can wrap your artwork with full body of bus',
    body: 'Every car can wrap up your artwork. But exclude glasses; that is a law from the government. We will provide the size to the client after an agreed-upon quotation.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Can advertise in short period',
    body: 'Unique offering for clients that want to advertise for a short period of time, like a special promotion or event, inviting the audience to take action with your promotion.',
  },
  {
    id: crypto.randomUUID(),
    title: 'Can select location',
    body: 'City Bus is running every main road Blvd in Phnom Penh. So Clients also can select main target location based on your marketing activities. Please check the map in the slide...',
  },
];

const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=1200';

const EXAMPLE_BUS_IMAGES = [
  'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600',
  'https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=600',
  'https://images.unsplash.com/photo-1511919884226-fd3cad34687c?w=600',
  'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=600',
];

function createEmptyCard(): InfoCard {
  return { id: crypto.randomUUID(), title: '', body: '' };
}

function createInitialTabContent(tabId: CityBusTabId): TabContent {
  if (tabId === 'fullWrap') {
    return {
      infoCards: DEFAULT_FULL_WRAP_CARDS.map((c) => ({ ...c, id: crypto.randomUUID() })),
      images: [...EXAMPLE_BUS_IMAGES],
    };
  }
  return { infoCards: [], images: [] };
}

function createInitialContent(): Record<CityBusTabId, TabContent> {
  return TAB_IDS.reduce(
    (acc, id) => {
      acc[id] = createInitialTabContent(id);
      return acc;
    },
    {} as Record<CityBusTabId, TabContent>
  );
}

export function CityBusPage({ onBack }: CityBusPageProps) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState<CityBusTabId>('fullWrap');
  const [content, setContent] = useState<Record<CityBusTabId, TabContent>>(createInitialContent);
  const [bannerImage, setBannerImage] = useState(DEFAULT_BANNER);
  const [sheetMode, setSheetMode] = useState<'banner' | 'card' | 'image' | null>(null);
  const [editingCardIndex, setEditingCardIndex] = useState<number | null>(null);
  const [editingImageIndex, setEditingImageIndex] = useState<number | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const tabContent = content[activeTab];
  const infoCards = tabContent.infoCards;
  const images = tabContent.images;

  const updateTabContent = (updates: Partial<TabContent>) => {
    setContent((prev) => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], ...updates },
    }));
  };

  const updateCard = (index: number, updates: Partial<InfoCard>) => {
    setContent((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        infoCards: prev[activeTab].infoCards.map((c, i) =>
          i === index ? { ...c, ...updates } : c
        ),
      },
    }));
  };

  const addCard = () => {
    updateTabContent({
      infoCards: [...infoCards, createEmptyCard()],
    });
    setEditingCardIndex(infoCards.length);
    setSheetMode('card');
  };

  const removeCard = (index: number) => {
    updateTabContent({
      infoCards: infoCards.filter((_, i) => i !== index),
    });
    setSheetMode(null);
    setEditingCardIndex(null);
  };

  const addImage = () => {
    updateTabContent({ images: [...images, ''] });
    setEditingImageIndex(images.length);
    setSheetMode('image');
  };

  const updateImage = (index: number, url: string) => {
    setContent((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        images: prev[activeTab].images.map((img, i) => (i === index ? url : img)),
      },
    }));
  };

  const removeImage = (index: number) => {
    updateTabContent({ images: images.filter((_, i) => i !== index) });
    setSheetMode(null);
    setEditingImageIndex(null);
  };

  const openCardSheet = (index: number) => {
    setEditingCardIndex(index);
    setSheetMode('card');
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

  const activeCard = editingCardIndex !== null ? infoCards[editingCardIndex] : null;
  const activeImageUrl = editingImageIndex !== null ? images[editingImageIndex] : null;

  const cardIcons = [Bus, Package, Calendar, MapPin];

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
                  {t('pages.cityBus.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.cityBus.subtitle')}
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
          <h2 className="text-lg font-semibold">{t('pages.cityBus.bannerTitle')}</h2>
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
                  {t('pages.cityBus.noBanner')}
                </div>
              )}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center pointer-events-none">
                <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-md bg-black/50 text-white text-sm font-medium">
                  {t('pages.cityBus.editBanner')}
                </span>
              </div>
            </div>
            <div className="px-4 py-2 border-t flex items-center justify-between" style={{ borderColor: 'hsl(var(--border))' }}>
              <span className="text-sm text-muted-foreground">{t('pages.cityBus.bannerHint')}</span>
              <span className="text-sm font-medium text-primary">{t('pages.cityBus.editBanner')}</span>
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
              {t(`pages.cityBus.tabs.${tabId}`)}
            </button>
          ))}
        </div>

        {/* Info cards */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{t('pages.cityBus.infoCardsTitle')}</h2>
            <Button variant="outline" size="sm" onClick={addCard}>
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.cityBus.addCard')}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{t('pages.cityBus.clickCardToEdit')}</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {infoCards.map((card, index) => {
              const Icon = cardIcons[index % cardIcons.length];
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => openCardSheet(index)}
                  className="text-left rounded-xl border p-4 transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50 bg-card"
                  style={{ borderColor: 'hsl(var(--border))', borderLeftWidth: '4px', borderLeftColor: 'hsl(var(--primary))' }}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-semibold text-primary">{card.title || t('pages.cityBus.untitledCard')}</h3>
                      <p className="text-sm text-muted-foreground mt-1 line-clamp-3">{card.body || '—'}</p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Example images */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">{t('pages.cityBus.exampleImagesTitle')}</h2>
            <Button variant="outline" size="sm" onClick={addImage}>
              <Plus className="w-4 h-4 mr-2" />
              {t('pages.cityBus.addImage')}
            </Button>
          </div>
          <p className="text-sm text-muted-foreground">{t('pages.cityBus.clickImageToEdit')}</p>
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

      {/* Edit info card sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'card' && activeCard !== null}
        onClose={() => { setSheetMode(null); setEditingCardIndex(null); }}
        title={t('pages.cityBus.editCard')}
        size="md"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => editingCardIndex !== null && removeCard(editingCardIndex)}
              disabled={editingCardIndex === null}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {t('common.delete')}
            </Button>
            <Button onClick={() => { setSheetMode(null); setEditingCardIndex(null); }}>
              {t('common.done')}
            </Button>
          </div>
        }
      >
        {activeCard && editingCardIndex !== null && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.cityBus.cardTitle')}</Label>
              <Input
                value={activeCard.title}
                onChange={(e) => updateCard(editingCardIndex, { title: e.target.value })}
                placeholder={t('pages.cityBus.cardTitlePlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.cityBus.cardBody')}</Label>
              <textarea
                value={activeCard.body}
                onChange={(e) => updateCard(editingCardIndex, { body: e.target.value })}
                placeholder={t('pages.cityBus.cardBodyPlaceholder')}
                rows={4}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ borderColor: 'hsl(var(--input))' }}
              />
            </div>
          </div>
        )}
      </SlideInSheet>

      {/* Edit example image sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'image' && editingImageIndex !== null}
        onClose={() => { setSheetMode(null); setEditingImageIndex(null); }}
        title={t('pages.cityBus.editImage')}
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
            <Label>{t('pages.cityBus.exampleImageLabel')}</Label>
            <ImagePicker
              value={images[editingImageIndex] || ''}
              onChange={(url) => updateImage(editingImageIndex, url)}
              placeholder={t('pages.cityBus.chooseImage')}
            />
          </div>
        )}
      </SlideInSheet>

      {/* Edit page banner sheet */}
      <SlideInSheet
        isOpen={sheetMode === 'banner'}
        onClose={() => setSheetMode(null)}
        title={t('pages.cityBus.bannerSheetTitle')}
        size="md"
        footer={
          <Button onClick={() => setSheetMode(null)} className="w-full">
            {t('common.done')}
          </Button>
        }
      >
        <div className="space-y-4">
          <Label>{t('pages.cityBus.bannerImageLabel')}</Label>
          <ImagePicker
            value={bannerImage}
            onChange={setBannerImage}
            placeholder={t('pages.cityBus.chooseImage')}
          />
        </div>
      </SlideInSheet>
    </div>
  );
}
