import { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  CheckCircle,
  Lightbulb,
  MapPin,
  Rocket,
  BarChart2,
  Target,
  type LucideIcon,
} from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { SlideInSheet } from '@/components/SlideInSheet';

export type SellingPointIconId = 'lightbulb' | 'map' | 'rocket' | 'chart' | 'target';

export interface SellingPoint {
  id: string;
  iconId: SellingPointIconId;
  title: string;
  description: string;
}

interface SellingPointsPageProps {
  onBack: () => void;
}

const ICON_MAP: Record<SellingPointIconId, LucideIcon> = {
  lightbulb: Lightbulb,
  map: MapPin,
  rocket: Rocket,
  chart: BarChart2,
  target: Target,
};

const ICON_IDS: SellingPointIconId[] = ['lightbulb', 'map', 'rocket', 'chart', 'target'];

const DEFAULT_BANNER = 'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200';

function createEmptyPoint(): SellingPoint {
  return {
    id: crypto.randomUUID(),
    iconId: 'lightbulb',
    title: '',
    description: '',
  };
}

const SAMPLE_POINTS: SellingPoint[] = [
  {
    id: crypto.randomUUID(),
    iconId: 'lightbulb',
    title: 'Full-Service Creative Ad Solutions',
    description: 'This section describes a highly experienced creative team (10+ years) that designs "unmissable" visual experiences and builds landmarks, transforming client visions. Amplify your brand where it matters most—on the streets, in the crowd, and across the nation!',
  },
  {
    id: crypto.randomUUID(),
    iconId: 'map',
    title: 'Nationwide Strategic Dominance',
    description: 'OOH (Out-Of-Home) media is unskippable and prominently positioned for standout and memorable advertisements. We strategically place brands in high-traffic "Hot Zones" nationwide to ensure maximum recall and 24/7 visibility.',
  },
  {
    id: crypto.randomUUID(),
    iconId: 'rocket',
    title: 'Effortless Execution & Growth',
    description: 'Effortless business growth with comprehensive consulting and planning services designed to save time and maximize impact. From the first strategic session to the final installation, we are involved every step of the way to ensure your advertising goals are met with excellence.',
  },
  {
    id: crypto.randomUUID(),
    iconId: 'chart',
    title: 'Data Driven Success',
    description: 'An advanced tool for measuring OOH media effectiveness, providing precise viewership data and real-time analytics. By integrating these metrics into media planning, businesses can define, track, and guarantee campaign success.',
  },
  {
    id: crypto.randomUUID(),
    iconId: 'target',
    title: 'Precision Audience Targeting',
    description: 'Reach the right people at the right time through advanced marketing strategies. We target diverse segments, ensuring your brand resonates deeply with specific communities most likely to convert into customers.',
  },
];

export function SellingPointsPage({ onBack }: SellingPointsPageProps) {
  const { t } = useTranslation();
  const [points, setPoints] = useState<SellingPoint[]>(() =>
    SAMPLE_POINTS.map((p) => ({ ...p, id: crypto.randomUUID() }))
  );
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const activePoint = editingIndex !== null ? points[editingIndex] : null;

  const updatePoint = (index: number, updates: Partial<SellingPoint>) => {
    setPoints((prev) =>
      prev.map((p, i) => (i === index ? { ...p, ...updates } : p))
    );
  };

  const addPoint = () => {
    setPoints((prev) => [...prev, createEmptyPoint()]);
    setEditingIndex(points.length);
    setSheetOpen(true);
  };

  const removePoint = (index: number) => {
    setPoints((prev) => prev.filter((_, i) => i !== index));
    setEditingIndex(null);
    setSheetOpen(false);
  };

  const openSheet = (index: number) => {
    setEditingIndex(index);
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
                  {t('pages.sellingPoints.title')}
                </h1>
                <p className="text-blue-100 text-sm mt-1">
                  {t('pages.sellingPoints.subtitle')}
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

      <div className="content-container py-8 space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {t('pages.sellingPoints.clickToEdit')}
          </p>
          <Button variant="outline" size="sm" onClick={addPoint}>
            <Plus className="w-4 h-4 mr-2" />
            {t('pages.sellingPoints.addPoint')}
          </Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {points.map((point, index) => {
            const Icon = ICON_MAP[point.iconId];
            return (
              <button
                key={point.id}
                type="button"
                onClick={() => openSheet(index)}
                className="text-left rounded-xl border p-5 transition-all hover:ring-2 hover:ring-primary/50 hover:border-primary/50 bg-card"
                style={{ borderColor: 'hsl(var(--border))' }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-primary mb-2">
                  {point.title || t('pages.sellingPoints.untitled')}
                </h3>
                <p className="text-sm text-muted-foreground line-clamp-4">
                  {point.description || '—'}
                </p>
              </button>
            );
          })}
          <button
            type="button"
            onClick={addPoint}
            className="min-h-[180px] rounded-xl border-2 border-dashed flex flex-col items-center justify-center gap-2 transition-colors hover:bg-muted/50 hover:border-primary/50"
            style={{ borderColor: 'hsl(var(--border))', color: 'hsl(var(--muted-foreground))' }}
          >
            <Plus className="w-10 h-10" />
            <span className="text-sm font-medium">{t('pages.sellingPoints.addPoint')}</span>
          </button>
        </div>
      </div>

      <SlideInSheet
        isOpen={sheetOpen && activePoint !== null}
        onClose={() => { setSheetOpen(false); setEditingIndex(null); }}
        title={t('pages.sellingPoints.editPoint')}
        size="lg"
        footer={
          <div className="flex items-center justify-between w-full">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => editingIndex !== null && removePoint(editingIndex)}
              disabled={editingIndex === null}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="w-4 h-4 mr-1" />
              {t('common.delete')}
            </Button>
            <Button onClick={() => { setSheetOpen(false); setEditingIndex(null); }}>
              {t('common.done')}
            </Button>
          </div>
        }
      >
        {activePoint && editingIndex !== null && (
          <div className="space-y-4">
            <div className="space-y-2">
              <Label>{t('pages.sellingPoints.iconLabel')}</Label>
              <div className="flex flex-wrap gap-2">
                {ICON_IDS.map((iconId) => {
                  const Icon = ICON_MAP[iconId];
                  const isActive = activePoint.iconId === iconId;
                  return (
                    <button
                      key={iconId}
                      type="button"
                      onClick={() => updatePoint(editingIndex, { iconId })}
                      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted hover:bg-muted/80'
                      }`}
                      title={t(`pages.sellingPoints.icons.${iconId}`)}
                    >
                      <Icon className="w-5 h-5" />
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="space-y-2">
              <Label>{t('pages.sellingPoints.titleLabel')}</Label>
              <Input
                value={activePoint.title}
                onChange={(e) => updatePoint(editingIndex, { title: e.target.value })}
                placeholder={t('pages.sellingPoints.titlePlaceholder')}
              />
            </div>
            <div className="space-y-2">
              <Label>{t('pages.sellingPoints.descriptionLabel')}</Label>
              <textarea
                value={activePoint.description}
                onChange={(e) => updatePoint(editingIndex, { description: e.target.value })}
                placeholder={t('pages.sellingPoints.descriptionPlaceholder')}
                rows={6}
                className="w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                style={{ borderColor: 'hsl(var(--input))' }}
              />
            </div>
          </div>
        )}
      </SlideInSheet>
    </div>
  );
}
